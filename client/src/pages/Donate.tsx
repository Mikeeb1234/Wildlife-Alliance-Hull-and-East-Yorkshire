import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import DonationForm from "@/components/donation/DonationForm";
import { Link } from "wouter";

// Make sure to call loadStripe outside of a component's render to avoid
// recreating the Stripe object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error("Missing Stripe public key. Please add VITE_STRIPE_PUBLIC_KEY to your environment variables.");
}

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const Donate = () => {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [donationAmount, setDonationAmount] = useState<number | null>(null);
  const [donorEmail, setDonorEmail] = useState<string>("");
  const [donorName, setDonorName] = useState<string>("");
  const [donationType, setDonationType] = useState<string>("one-time");
  const [giftAid, setGiftAid] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubscription, setIsSubscription] = useState<boolean>(false);
  const [customerId, setCustomerId] = useState<string | undefined>(undefined);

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
          donationType: type,
          giftAid: giftAid,
          name: donorName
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
      
      // Handle subscription data if applicable
      if (data.isSubscription) {
        setIsSubscription(true);
        setCustomerId(data.customerId);
      } else {
        setIsSubscription(false);
        setCustomerId(undefined);
      }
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
        <div className="container mx-auto pt-4 px-4">
          <Link to="/">
            <button className="flex items-center text-primary hover:text-primary/80 transition-colors mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Back to Home
            </button>
          </Link>
        </div>
        {/* Hero Banner for Donation Page */}
        <div className="relative bg-cover bg-center h-[300px]" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=600')` }}>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/50"></div>
          <div className="container mx-auto px-4 h-full flex items-center relative z-10">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Support Our Wildlife</h1>
              <p className="text-xl text-white/90">Your donation today could save a life tomorrow</p>
            </div>
          </div>
        </div>

        <section className="py-16 bg-neutral-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Left column - Donation information */}
              <div className="lg:col-span-1 order-2 lg:order-1">
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6 sticky top-8">
                  <h3 className="text-2xl font-bold text-primary mb-4">Why Donate?</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg mb-1">Save Local Wildlife</h4>
                        <p className="text-neutral-600 text-sm">
                          Your donation directly funds our rescue and rehabilitation efforts for injured and orphaned wildlife in Hull and East Yorkshire.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg mb-1">Emergency Response</h4>
                        <p className="text-neutral-600 text-sm">
                          Help keep our 24/7 wildlife emergency rescue service operating all year round for animals in distress.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg mb-1">Conservation Impact</h4>
                        <p className="text-neutral-600 text-sm">
                          Support our conservation efforts to protect and preserve wildlife habitats in our local area.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-neutral-200">
                    <h4 className="font-semibold text-lg mb-3">Your Donation Will Help:</h4>
                    <ul className="space-y-2 text-sm text-neutral-600">
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>Provide medication and veterinary care</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>Supply specialist equipment and food</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>Maintain our wildlife rescue vehicles</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>Train more wildlife rescue volunteers</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-8 py-4 px-4 bg-primary/5 rounded-lg">
                    <div className="flex items-center">
                      <img src="https://images.unsplash.com/photo-1484557985045-edf25e08da73?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&crop=faces" 
                        alt="Wildlife rehabilitator" className="w-16 h-16 rounded-full object-cover mr-4"/>
                      <div>
                        <p className="text-sm italic text-neutral-600">
                          "Every donation, no matter how small, helps us save more wildlife in need."
                        </p>
                        <p className="text-sm font-semibold mt-1">- Wildlife Alliance Team</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Right column - Donation form */}
              <div className="lg:col-span-2 order-1 lg:order-2">
                <div className="bg-white rounded-xl shadow-md p-8">
                  <h2 className="text-3xl font-bold mb-6 text-primary text-center">
                    Make a Donation
                  </h2>

                  {clientSecret ? (
                    <Elements stripe={stripePromise} options={{ clientSecret, appearance: appearance as any }}>
                      <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-100">
                        <p className="font-medium text-center mb-2">Donation Summary</p>
                        <p className="text-center text-2xl font-bold text-primary">£{donationAmount}</p>
                        <p className="text-center text-sm text-neutral-500 mb-2">{donationType === "monthly" ? "Monthly donation" : "One-time donation"}</p>
                        {giftAid && (
                          <p className="text-center text-sm font-medium text-green-600">With Gift Aid</p>
                        )}
                      </div>
                      <DonationForm 
                        clientSecret={clientSecret} 
                        amount={donationAmount || 0}
                        email={donorEmail}
                        donationType={donationType}
                        isSubscription={isSubscription}
                        customerId={customerId}
                      />
                    </Elements>
                  ) : (
                    <div className="space-y-6">
                      {error && (
                        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                          {error}
                        </div>
                      )}
                      
                      <div className="space-y-6">
                        <div className="mb-8">
                          <h3 className="text-xl font-semibold mb-4 text-primary">Select Donation Type</h3>
                          <div className="grid grid-cols-2 gap-4">
                            <button
                              type="button"
                              className={`py-3 px-4 rounded-lg font-medium text-center border-2 transition-all duration-200 ${
                                donationType === "one-time" 
                                  ? "border-primary bg-primary text-white" 
                                  : "border-neutral-300 bg-white text-neutral-700 hover:border-primary hover:text-primary"
                              }`}
                              onClick={() => setDonationType("one-time")}
                            >
                              One-time
                            </button>
                            <button
                              type="button"
                              className={`py-3 px-4 rounded-lg font-medium text-center border-2 transition-all duration-200 ${
                                donationType === "monthly" 
                                  ? "border-primary bg-primary text-white" 
                                  : "border-neutral-300 bg-white text-neutral-700 hover:border-primary hover:text-primary"
                              }`}
                              onClick={() => setDonationType("monthly")}
                            >
                              Monthly
                            </button>
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="text-xl font-semibold mb-4 text-primary">Choose Amount</h3>
                          <div className="grid grid-cols-3 gap-4 mb-4">
                            {[10, 25, 50, 75, 100, 250].map((amount) => (
                              <button
                                key={amount}
                                type="button"
                                onClick={() => handleAmountSubmit(amount, donorEmail, donationType)}
                                className={`py-4 px-2 rounded-lg font-bold text-center border-2 hover:scale-105 transition-all duration-200 ${
                                  donationAmount === amount 
                                    ? "border-primary bg-primary text-white" 
                                    : "border-neutral-200 bg-white text-neutral-700 hover:border-primary hover:text-primary"
                                }`}
                              >
                                £{amount}
                              </button>
                            ))}
                          </div>
                          <div className="mt-4">
                            <label htmlFor="customAmount" className="block mb-2 font-medium text-neutral-700">
                              Other Amount
                            </label>
                            <div className="flex">
                              <span className="inline-flex items-center px-4 bg-neutral-100 border border-r-0 border-neutral-300 rounded-l-lg text-neutral-500">
                                £
                              </span>
                              <input
                                type="number"
                                id="customAmount"
                                min="1"
                                step="1"
                                placeholder="Enter amount"
                                className="flex-1 py-3 px-4 border border-neutral-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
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
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="name" className="block mb-2 font-medium text-neutral-700">
                              Your Name (Optional)
                            </label>
                            <input
                              type="text"
                              id="name"
                              value={donorName}
                              onChange={(e) => setDonorName(e.target.value)}
                              placeholder="John Smith"
                              className="w-full py-3 px-4 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                            />
                          </div>
                          <div>
                            <label htmlFor="email" className="block mb-2 font-medium text-neutral-700">
                              Email Address (Optional)
                            </label>
                            <input
                              type="email"
                              id="email"
                              value={donorEmail}
                              onChange={(e) => setDonorEmail(e.target.value)}
                              placeholder="your.email@example.com"
                              className="w-full py-3 px-4 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                            />
                          </div>
                        </div>
                        
                        <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-100">
                          <label className="flex items-start cursor-pointer">
                            <input
                              type="checkbox"
                              checked={giftAid}
                              onChange={() => setGiftAid(!giftAid)}
                              className="mt-1 h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
                            />
                            <span className="ml-3 text-sm">
                              <span className="font-medium text-neutral-700">Add Gift Aid to my donation</span>
                              <p className="text-neutral-600 mt-1">
                                I am a UK taxpayer and I would like The Wildlife Alliance to treat all donations I have made in the past 4 years, and all future donations, as Gift Aid donations until I notify you otherwise.
                              </p>
                            </span>
                          </label>
                        </div>
                        
                        <div className="pt-4">
                          <button
                            type="button"
                            onClick={() => {
                              const input = document.getElementById('customAmount') as HTMLInputElement;
                              const amount = parseFloat(input.value);
                              if (amount && amount > 0) {
                                handleAmountSubmit(amount, donorEmail, donationType);
                              } else if (donationAmount) {
                                handleAmountSubmit(donationAmount, donorEmail, donationType);
                              } else {
                                setError("Please select or enter a donation amount");
                              }
                            }}
                            className="w-full py-4 px-6 bg-primary text-white text-lg font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200 flex items-center justify-center"
                            disabled={loading}
                          >
                            {loading ? (
                              <>
                                <div className="mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                Processing...
                              </>
                            ) : (
                              `Donate ${donationAmount ? `£${donationAmount}` : ""} ${donationType === "monthly" ? "Monthly" : "Now"}`
                            )}
                          </button>
                          
                          <p className="text-center text-sm text-neutral-500 mt-4">
                            Powered by Stripe. Your donation is secure and encrypted.
                          </p>
                        </div>
                      </div>
                      
                      <div className="pt-6 border-t border-neutral-200">
                        <h3 className="text-xl font-semibold mb-4 text-primary text-center">Other Ways to Help</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Link href="/" className="block p-4 border border-neutral-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-all duration-200">
                            <h4 className="font-semibold mb-1">Volunteer With Us</h4>
                            <p className="text-sm text-neutral-600">Help directly with wildlife rescue and care</p>
                          </Link>
                          <Link href="/" className="block p-4 border border-neutral-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-all duration-200">
                            <h4 className="font-semibold mb-1">Become a Member</h4>
                            <p className="text-sm text-neutral-600">Support our work with a regular membership</p>
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Donate;