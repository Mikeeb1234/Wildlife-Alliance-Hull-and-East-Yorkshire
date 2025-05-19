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
      const { amount, donationType } = req.body;
      
      // Validate amount
      if (!amount || amount < 1) {
        return res.status(400).json({ message: "Invalid donation amount" });
      }

      // Create a PaymentIntent with the order amount and currency
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "gbp",
        description: donationType ? `Donation: ${donationType}` : "Donation to The Wildlife Alliance",
        // Add receipt email if available
        ...(req.body.email && { receipt_email: req.body.email }),
        metadata: {
          donationType: donationType || 'one-time',
          source: 'website'
        }
      });

      res.status(200).json({
        clientSecret: paymentIntent.client_secret
      });
    } catch (error: any) {
      console.error("Error creating payment intent:", error);
      res.status(500).json({ 
        message: "Error creating payment intent", 
        error: error.message 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
