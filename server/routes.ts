import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { storage } from "./storage";
import { insertContactMessageSchema, insertSubscriberSchema } from "@shared/schema";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.safeParse(req.body);
      
      if (!validatedData.success) {
        return res.status(400).json({ 
          message: "Invalid form data", 
          errors: validatedData.error.errors 
        });
      }

      const message = await storage.createContactMessage(validatedData.data);
      
      res.status(201).json({
        message: "Contact message received successfully",
        data: message
      });
    } catch (error) {
      console.error("Error saving contact message:", error);
      res.status(500).json({ message: "Failed to save contact message" });
    }
  });

  // Email subscribe endpoint
  app.post("/api/subscribe", async (req, res) => {
    try {
      const validatedData = insertSubscriberSchema.safeParse(req.body);
      
      if (!validatedData.success) {
        return res.status(400).json({ 
          message: "Invalid subscription data", 
          errors: validatedData.error.errors 
        });
      }

      // Check if email already exists
      const existingSubscriber = await storage.getSubscriberByEmail(validatedData.data.email);
      if (existingSubscriber) {
        return res.status(200).json({ 
          message: "Email already subscribed",
          data: existingSubscriber,
          alreadySubscribed: true
        });
      }

      const subscriber = await storage.createSubscriber(validatedData.data);
      
      // Here you could integrate with your email service (e.g., SendGrid) 
      // to send a welcome email to the new subscriber
      
      res.status(201).json({
        message: "Subscription successful",
        data: subscriber
      });
    } catch (error) {
      console.error("Error processing subscription:", error);
      res.status(500).json({ message: "Failed to process subscription" });
    }
  });

  // Stripe payment routes
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, donationType, email, name, giftAid } = req.body;
      
      // Validate amount
      if (!amount || amount < 1) {
        return res.status(400).json({ message: "Invalid donation amount" });
      }

      // Handle recurring donations (subscriptions) vs one-time donations
      if (donationType === 'monthly') {
        // For recurring donations, we need to create a customer and subscription
        // First create or retrieve a customer
        let customer;
        if (email) {
          // Check if customer already exists
          const existingCustomers = await stripe.customers.list({
            email: email,
            limit: 1
          });

          if (existingCustomers.data.length > 0) {
            customer = existingCustomers.data[0];
          } else {
            // Create a new customer
            customer = await stripe.customers.create({
              email: email,
              name: name || undefined,
              metadata: {
                donationType: 'monthly',
                giftAid: giftAid ? 'yes' : 'no',
                source: 'website'
              }
            });
          }
        } else {
          // Create anonymous customer
          customer = await stripe.customers.create({
            metadata: {
              donationType: 'monthly',
              giftAid: giftAid ? 'yes' : 'no',
              source: 'website'
            }
          });
        }

        // Create a subscription setup intent that will be used to collect payment details
        const setupIntent = await stripe.setupIntents.create({
          customer: customer.id,
          payment_method_types: ['card'],
          metadata: {
            donationType: 'monthly',
            amount: amount.toString(),
            giftAid: giftAid ? 'yes' : 'no'
          }
        });

        // Return the client secret for the setup intent
        res.status(200).json({
          clientSecret: setupIntent.client_secret,
          isSubscription: true,
          customerId: customer.id
        });
      } else {
        // For one-time donations, create a PaymentIntent
        const paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(amount * 100), // Convert to cents
          currency: "gbp",
          description: donationType ? `Donation: ${donationType}` : "Donation to The Wildlife Alliance",
          // Add receipt email if available
          ...(email && { receipt_email: email }),
          metadata: {
            donationType: 'one-time',
            giftAid: giftAid ? 'yes' : 'no',
            name: name || undefined,
            source: 'website'
          }
        });

        res.status(200).json({
          clientSecret: paymentIntent.client_secret,
          isSubscription: false
        });
      }
    } catch (error: any) {
      console.error("Error processing donation:", error);
      res.status(500).json({ 
        message: "Error processing donation", 
        error: error.message 
      });
    }
  });
  
  // Handle subscription completion after payment method is set up
  app.post("/api/complete-subscription", async (req, res) => {
    try {
      const { setupIntentId, customerId, amount } = req.body;
      
      if (!setupIntentId || !customerId || !amount) {
        return res.status(400).json({ message: "Missing required subscription details" });
      }
      
      // Get the payment method from the setup intent
      const setupIntent = await stripe.setupIntents.retrieve(setupIntentId);
      
      if (!setupIntent.payment_method) {
        return res.status(400).json({ message: "No payment method provided" });
      }
      
      // Create a subscription using the payment method
      const subscription = await stripe.subscriptions.create({
        customer: customerId,
        items: [
          {
            price_data: {
              currency: 'gbp',
              product_data: {
                name: 'Monthly Donation to The Wildlife Alliance',
                description: 'Monthly recurring donation to support wildlife rescue and rehabilitation'
              },
              unit_amount: Math.round(amount * 100), // amount in cents
              recurring: {
                interval: 'month'
              }
            }
          }
        ],
        default_payment_method: setupIntent.payment_method as string,
        metadata: setupIntent.metadata || {}
      });
      
      res.status(200).json({
        success: true,
        subscriptionId: subscription.id,
        nextBillingDate: new Date(subscription.current_period_end * 1000).toISOString()
      });
    } catch (error: any) {
      console.error("Error creating subscription:", error);
      res.status(500).json({ 
        message: "Error creating subscription", 
        error: error.message 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
