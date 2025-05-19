import { useState } from "react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const emailSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().optional(),
});

type EmailSubscribeProps = {
  title?: string;
  description?: string;
  buttonText?: string;
  includeName?: boolean;
  className?: string;
};

const EmailSubscribe = ({
  title = "Join Our Newsletter",
  description = "Subscribe to receive wildlife updates, rescue stories, and more.",
  buttonText = "Subscribe",
  includeName = false,
  className = "",
}: EmailSubscribeProps) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate input
      const validatedData = emailSchema.parse({ email, name });

      // Send subscription request to the server
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validatedData),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || "Failed to subscribe");
      }

      // Reset form fields
      setEmail("");
      setName("");
      
      // Handle already subscribed case
      if (data.alreadySubscribed) {
        toast({
          title: "Already Subscribed",
          description: "This email is already on our mailing list.",
          variant: "default"
        });
      } else {
        // Show success message
        toast({
          title: "Subscription Successful!",
          description: "Thank you for subscribing to our newsletter.",
          variant: "default"
        });
      }
    } catch (error: any) {
      // Handle validation errors
      if (error instanceof z.ZodError) {
        toast({
          title: "Invalid Information",
          description: error.errors[0].message,
          variant: "destructive"
        });
      } else {
        // Handle API errors
        toast({
          title: "Subscription Failed",
          description: error.message || "Something went wrong. Please try again.",
          variant: "destructive"
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`bg-primary/5 rounded-lg p-6 ${className}`}>
      <div className="text-center mb-4">
        <h3 className="text-xl font-bold text-primary">{title}</h3>
        <p className="text-neutral-600 text-sm mt-1">{description}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        {includeName && (
          <div>
            <label htmlFor="subscriber-name" className="sr-only">Name</label>
            <input
              id="subscriber-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name (Optional)"
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
        )}
        
        <div>
          <label htmlFor="subscriber-email" className="sr-only">Email</label>
          <input
            id="subscriber-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your Email Address"
            required
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          />
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-6 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition duration-300 flex items-center justify-center"
        >
          {loading ? (
            <>
              <div className="mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Processing...
            </>
          ) : (
            buttonText
          )}
        </button>
      </form>
      
      <p className="text-xs text-neutral-500 mt-4 text-center">
        By subscribing, you agree to receive emails from The Wildlife Alliance. 
        We'll respect your privacy and you can unsubscribe at any time.
      </p>
    </div>
  );
};

export default EmailSubscribe;