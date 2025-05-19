import { useState, useEffect } from "react";
import {
  PaymentElement,
  useStripe,
  useElements,
  AddressElement
} from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface DonationFormProps {
  clientSecret: string;
  amount: number;
  email: string;
  donationType: string;
  isSubscription?: boolean;
  customerId?: string;
}

const DonationForm = ({ 
  clientSecret, 
  amount, 
  email, 
  donationType, 
  isSubscription = false,
  customerId
}: DonationFormProps) => {
  const stripe = useStripe();
  const elements = useElements();

  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [setupIntentId, setSetupIntentId] = useState<string | null>(null);

  useEffect(() => {
    if (!stripe) {
      return;
    }

    if (!clientSecret) {
      return;
    }

    // Check the payment status on component load
    if (isSubscription) {
      stripe.retrieveSetupIntent(clientSecret).then(({ setupIntent }) => {
        setSetupIntentId(setupIntent?.id || null);
        
        switch (setupIntent?.status) {
          case "succeeded":
            setMessage("Your payment method has been saved!");
            completeSubscription(setupIntent.id);
            break;
          case "processing":
            setMessage("Your payment method is being processed.");
            break;
          case "requires_payment_method":
            setMessage("Please provide your payment details for your monthly donation.");
            break;
          default:
            setMessage("Something went wrong.");
            break;
        }
      });
    } else {
      stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
        switch (paymentIntent?.status) {
          case "succeeded":
            setMessage("Payment succeeded!");
            setIsSuccess(true);
            break;
          case "processing":
            setMessage("Your payment is processing.");
            break;
          case "requires_payment_method":
            setMessage("Please provide your payment details.");
            break;
          default:
            setMessage("Something went wrong.");
            break;
        }
      });
    }
  }, [stripe, clientSecret, isSubscription]);

  const completeSubscription = async (setupIntentId: string) => {
    if (!customerId) return;
    
    try {
      const response = await fetch('/api/complete-subscription', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          setupIntentId,
          customerId,
          amount
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setIsSuccess(true);
        setMessage("Your monthly donation has been set up successfully!");
      } else {
        setMessage("There was an issue setting up your recurring donation.");
      }
    } catch (error) {
      console.error('Error completing subscription:', error);
      setMessage("Failed to complete your subscription setup.");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js hasn't yet loaded.
      // Make sure to disable form submission until Stripe.js has loaded.
      return;
    }

    setIsLoading(true);

    try {
      if (isSubscription) {
        // For recurring donations, we need to confirm a SetupIntent
        const { error, setupIntent } = await stripe.confirmSetup({
          elements,
          redirect: 'if_required',
        });

        if (error) {
          if (error.type === "card_error" || error.type === "validation_error") {
            setMessage(error.message || "An unexpected error occurred.");
          } else {
            setMessage("An unexpected error occurred.");
          }
          setIsLoading(false);
          return;
        }

        if (setupIntent && setupIntent.status === 'succeeded') {
          // Setup was successful, now complete the subscription process
          await completeSubscription(setupIntent.id);
          setIsSuccess(true);
        } else {
          // For cases that require additional authentication
          setMessage("Processing your recurring donation...");
        }
      } else {
        // For one-time donations, confirm the PaymentIntent
        const { error, paymentIntent } = await stripe.confirmPayment({
          elements,
          redirect: 'if_required',
          confirmParams: {
            receipt_email: email || undefined,
          }
        });

        // This point will only be reached if there is an immediate error or success
        if (error) {
          if (error.type === "card_error" || error.type === "validation_error") {
            setMessage(error.message || "An unexpected error occurred.");
          } else {
            setMessage("An unexpected error occurred.");
          }
        } else if (paymentIntent && paymentIntent.status === 'succeeded') {
          // Payment was successful
          setIsSuccess(true);
          setMessage("Your donation was successful! Thank you for supporting wildlife rescue.");
        } else {
          // For cases that require additional authentication
          setMessage("Processing your donation...");
        }
      }
    } catch (err) {
      console.error("Payment submission error:", err);
      setMessage("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="p-6 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-green-600 mb-2">Thank You!</h2>
        <p className="text-lg mb-4">Your donation of £{amount} has been successfully processed.</p>
        <p className="mb-6">A receipt has been sent to your email address.</p>
        <p className="text-sm text-neutral-600">Your generous support helps us continue our wildlife rescue and rehabilitation work in Hull and East Yorkshire.</p>
      </div>
    );
  }

  return (
    <form id="payment-form" onSubmit={handleSubmit}>
      <PaymentElement id="payment-element" options={{ layout: 'tabs' }} />
      
      {/* Show any error or success messages */}
      {message && (
        <div className={`mt-4 p-4 rounded-md ${isSuccess ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}
      
      <Button
        disabled={isLoading || !stripe || !elements}
        className="w-full mt-6 bg-primary hover:bg-primary/90"
        type="submit"
      >
        {isLoading ? (
          <span className="flex items-center">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Processing...
          </span>
        ) : (
          <span>Pay £{amount} {donationType === "monthly" ? "monthly" : ""}</span>
        )}
      </Button>
      
      <p className="mt-4 text-sm text-center text-neutral-600">
        Your payment is processed securely through Stripe. We do not store your payment details.
      </p>
    </form>
  );
};

export default DonationForm;