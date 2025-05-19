import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

const mailingListSchema = z.object({
  firstName: z.string().min(1, { message: 'First name is required' }),
  email: z.string().email({ message: 'Valid email is required' }),
});

type MailingListFormValues = z.infer<typeof mailingListSchema>;

const MailingListPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasSubscribed, setHasSubscribed] = useState(false);
  const { toast } = useToast();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<MailingListFormValues>({
    resolver: zodResolver(mailingListSchema),
    defaultValues: {
      firstName: '',
      email: '',
    },
  });

  useEffect(() => {
    // Check if user has already seen popup
    const hasSeenPopup = localStorage.getItem('hasSeenMailingListPopup');
    
    // If they haven't seen it before, show popup after 5 second delay
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        // Set flag in localStorage so it doesn't show again in this session
        localStorage.setItem('hasSeenMailingListPopup', 'true');
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const onSubmit = async (data: MailingListFormValues) => {
    try {
      // Send subscription data to the server
      await apiRequest('POST', '/api/subscribe', {
        name: data.firstName,
        email: data.email,
      });
      
      // Success! Show toast and close popup
      toast({
        title: "Subscription Successful",
        description: "Thank you for joining our mailing list!",
      });
      
      setHasSubscribed(true);
      reset();
      
      // Close popup after showing success message
      setTimeout(() => {
        setIsOpen(false);
      }, 3000);
      
    } catch (error) {
      // Show error toast
      toast({
        title: "Subscription Failed",
        description: "There was a problem with your subscription. Please try again.",
        variant: "destructive",
      });
    }
  };

  const closePopup = () => {
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={closePopup}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white rounded-xl shadow-lg max-w-md w-full p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closePopup}
              className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-800"
            >
              <X size={20} />
            </button>
            
            {hasSubscribed ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-primary">Thank You!</h3>
                <p className="text-neutral-600">
                  You've been successfully added to our mailing list.
                </p>
              </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-primary">Join Our Mailing List</h3>
                  <p className="text-neutral-600 text-sm">
                    Sign up to receive updates about wildlife rescues, events, and ways you can help.
                  </p>
                </div>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-neutral-700 mb-1">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${errors.firstName ? 'border-red-500' : 'border-neutral-300'}`}
                      placeholder="Your first name"
                      {...register('firstName')}
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-xs text-red-600">{errors.firstName.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${errors.email ? 'border-red-500' : 'border-neutral-300'}`}
                      placeholder="Your email address"
                      {...register('email')}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                    )}
                  </div>
                  
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2 px-4 rounded-md transition duration-300 disabled:opacity-70"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center">
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Subscribing...
                        </span>
                      ) : (
                        'Subscribe Now'
                      )}
                    </button>
                    
                    <button
                      type="button"
                      onClick={closePopup}
                      className="w-full text-neutral-600 hover:text-neutral-800 text-sm mt-3"
                    >
                      No thanks, maybe later
                    </button>
                  </div>
                </form>
                
                <p className="text-xs text-neutral-500 mt-6">
                  We respect your privacy and will never share your information. You can unsubscribe at any time.
                </p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MailingListPopup;