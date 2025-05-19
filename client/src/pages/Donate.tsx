import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import DonationForm from "@/components/donation/DonationForm";

// Make sure to call loadStripe outside of a component's render to avoid
// recreating the Stripe object on every render.
// This is your test publishable API key.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error("Missing Stripe public key. Please add VITE_STRIPE_PUBLIC_KEY to your environment variables.");
}

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const Donate = () => {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [donationAmount, setDonationAmount] = useState<number | null>(null);
  const [donorEmail, setDonorEmail] = useState<string>("");
  const [donationType, setDonationType] = useState<string>("one-time");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const appearance = {
    theme: 'stripe',
    variables: {
      colorPrimary: '#1e5631',
    },
  };

  // Step 1: User selects donation amount
  const handleAmountSubmit = async (amount: number, email: string, type: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          amount: amount,
          email: email,
          donationType: type
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Something went wrong");
      }

      const data = await response.json();
      setClientSecret(data.clientSecret);
      setDonationAmount(amount);
      setDonorEmail(email);
      setDonationType(type);
    } catch (err: any) {
      setError(err.message || "An error occurred during payment processing");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="py-16 bg-neutral-100">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-6 text-primary font-heading text-center">
                Support Our Wildlife Rescue & Rehabilitation Work
              </h1>
              
              <p className="text-lg text-neutral-700 mb-8 text-center">
                Your donation helps us rescue, rehabilitate, and release injured and orphaned wildlife in Hull and East Yorkshire.
              </p>

              {clientSecret ? (
                <Elements stripe={stripePromise} options={{ clientSecret, appearance: appearance as any }}>
                  <div className="mb-6 p-4 bg-neutral-100 rounded-lg">
                    <p className="font-medium text-center mb-2">Donation Summary</p>
                    <p className="text-center text-2xl font-bold text-primary">£{donationAmount}</p>
                    <p className="text-center text-sm text-neutral-500">{donationType === "monthly" ? "Monthly donation" : "One-time donation"}</p>
                  </div>
                  <DonationForm 
                    clientSecret={clientSecret} 
                    amount={donationAmount || 0}
                    email={donorEmail}
                    donationType={donationType}
                  />
                </Elements>
              ) : (
                <div className="space-y-6">
                  {error && (
                    <div className="p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg">
                      {error}
                    </div>
                  )}
                  
                  <div className="bg-neutral-100 rounded-lg p-6 mb-8">
                    <h2 className="text-xl font-semibold mb-4 text-primary">Choose Donation Amount</h2>
                    
                    <div className="mb-4">
                      <label className="block mb-2 text-sm font-medium">Donation Type</label>
                      <div className="flex space-x-4">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="donationType"
                            value="one-time"
                            checked={donationType === "one-time"}
                            onChange={() => setDonationType("one-time")}
                            className="mr-2"
                          />
                          One-time
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="donationType"
                            value="monthly"
                            checked={donationType === "monthly"}
                            onChange={() => setDonationType("monthly")}
                            className="mr-2"
                          />
                          Monthly
                        </label>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="email" className="block mb-2 text-sm font-medium">
                        Email (Optional - for donation receipt)
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        placeholder="your.email@example.com"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    
                    <div className="mb-6">
                      <label className="block mb-2 text-sm font-medium">Amount</label>
                      <div className="grid grid-cols-3 gap-3">
                        {[10, 25, 50].map((amount) => (
                          <button
                            key={amount}
                            type="button"
                            onClick={() => handleAmountSubmit(amount, donorEmail, donationType)}
                            className="py-3 px-4 bg-white border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition duration-300"
                          >
                            £{amount}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="customAmount" className="block mb-2 text-sm font-medium">
                        Other Amount
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 bg-neutral-200 border border-r-0 border-gray-300 rounded-l-md">
                          £
                        </span>
                        <input
                          type="number"
                          id="customAmount"
                          min="1"
                          step="1"
                          placeholder="Enter amount"
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-primary"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              const input = e.target as HTMLInputElement;
                              const amount = parseFloat(input.value);
                              if (amount && amount > 0) {
                                handleAmountSubmit(amount, donorEmail, donationType);
                              }
                            }
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const input = document.getElementById('customAmount') as HTMLInputElement;
                            const amount = parseFloat(input.value);
                            if (amount && amount > 0) {
                              handleAmountSubmit(amount, donorEmail, donationType);
                            }
                          }}
                          className="ml-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition duration-300"
                        >
                          Donate
                        </button>
                      </div>
                    </div>
                    
                    {loading && (
                      <div className="text-center py-4">
                        <div className="inline-block w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                        <p className="mt-2 text-sm text-neutral-600">Processing your donation...</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <h3 className="text-primary font-semibold mb-2">How Your Donation Helps</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>£10 can feed a hedgehog for a week</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>£25 can provide medical treatment for an injured bird</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>£50 can help fund emergency rescue equipment</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>£100 can support a month of care for orphaned wildlife</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Donate;