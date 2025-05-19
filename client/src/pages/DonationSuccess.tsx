import { useEffect, useState } from "react";
import { Link } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackButton from "@/components/shared/BackButton";

const DonationSuccess = () => {
  const [paymentStatus, setPaymentStatus] = useState<string>("successful");
  
  // Parse the payment intent from the URL query params
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const paymentIntent = query.get("payment_intent");
    const paymentIntentClientSecret = query.get("payment_intent_client_secret");
    const redirectStatus = query.get("redirect_status");
    
    if (redirectStatus) {
      setPaymentStatus(redirectStatus);
    }
    
    // You could use these parameters to fetch the payment details from your server
    // if needed, but for simple donations it's not necessary
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-16">
        <BackButton />
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8 text-center">
            {paymentStatus === "succeeded" || paymentStatus === "successful" ? (
              <>
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <h1 className="text-3xl font-bold mb-4 text-primary">Thank You for Your Donation!</h1>
                <p className="text-lg mb-6 text-neutral-700">
                  Your contribution makes a real difference to wildlife in Hull and East Yorkshire.
                </p>
                <p className="mb-8 text-neutral-600">
                  A receipt has been sent to your email address if you provided one.
                </p>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary">What happens next?</h3>
                  <p className="text-neutral-600">
                    Your generous donation will directly support our wildlife rescue and rehabilitation work. 
                    Here's how we'll put your donation to work:
                  </p>
                  <ul className="space-y-2 text-left max-w-md mx-auto">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <span>Providing food and medical care for injured wildlife</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <span>Supporting our 24/7 wildlife emergency rescue service</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <span>Funding specialized equipment and rehabilitation facilities</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <span>Helping educate the public about wildlife conservation</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-10">
                  <Link href="/" className="bg-primary hover:bg-primary/90 text-white py-3 px-8 rounded-full font-semibold transition duration-300 inline-block">
                    Return to Homepage
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-yellow-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <h1 className="text-3xl font-bold mb-4 text-primary">Payment Processing</h1>
                <p className="text-lg mb-6 text-neutral-700">
                  Your donation is currently being processed. 
                </p>
                <p className="mb-8 text-neutral-600">
                  You will receive a confirmation email once the payment is complete.
                </p>
                <div className="mt-10">
                  <Link href="/" className="bg-primary hover:bg-primary/90 text-white py-3 px-8 rounded-full font-semibold transition duration-300 inline-block">
                    Return to Homepage
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DonationSuccess;