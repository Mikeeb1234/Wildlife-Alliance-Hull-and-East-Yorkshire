import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackButton from "@/components/shared/BackButton";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const formSchema = z.object({
  firstName: z.string().min(2, { message: "First name must be at least 2 characters" }),
  lastName: z.string().min(2, { message: "Last name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().min(10, { message: "Please enter a valid phone number" }),
  address: z.string().min(5, { message: "Address must be at least 5 characters" }),
  city: z.string().min(2, { message: "City must be at least 2 characters" }),
  postcode: z.string().min(5, { message: "Please enter a valid postcode" }),
  experience: z.string().optional(),
  interests: z.array(z.string()).min(1, { message: "Please select at least one area of interest" }),
  availability: z.string().min(1, { message: "Please select your availability" }),
  motivation: z.string().min(20, { message: "Please tell us why you want to volunteer (min 20 characters)" }),
  agreeTerms: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the terms and conditions" }),
  }),
});

type FormValues = z.infer<typeof formSchema>;

const interestOptions = [
  { id: "animal-care", label: "Animal Care" },
  { id: "rescue", label: "Wildlife Rescue" },
  { id: "transport", label: "Transport" },
  { id: "admin", label: "Administration" },
  { id: "fundraising", label: "Fundraising" },
  { id: "education", label: "Education & Outreach" },
  { id: "maintenance", label: "Facility Maintenance" },
];

const Volunteer = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      postcode: "",
      experience: "",
      interests: [],
      availability: "",
      motivation: "",
      agreeTerms: false,
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      // Here you would normally send data to the server
      // await apiRequest("POST", "/api/volunteer", data);
      
      // For demo purposes, let's simulate a successful submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Application submitted successfully",
        description: "Thank you for your interest in volunteering with us. We'll be in touch soon.",
        variant: "default",
      });
      
      setIsSuccess(true);
      form.reset();
    } catch (error) {
      console.error("Error submitting application:", error);
      toast({
        title: "Error submitting application",
        description: "There was a problem sending your application. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="py-12 bg-neutral-50">
          <div className="container mx-auto px-4">
            <BackButton />
            
            <div className="mt-8 text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Volunteer With Us</h1>
              <p className="max-w-3xl mx-auto text-lg text-neutral-700 mb-8">
                Join our team of dedicated volunteers and make a real difference to the wildlife in Hull and East Yorkshire.
              </p>
            </div>

            {!isSuccess ? (
              <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8 mt-8">
                <h2 className="text-2xl font-bold mb-6 text-primary font-heading">Volunteer Application Form</h2>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="John" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address *</FormLabel>
                            <FormControl>
                              <Input placeholder="john.doe@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number *</FormLabel>
                            <FormControl>
                              <Input placeholder="07123 456789" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Address *</FormLabel>
                          <FormControl>
                            <Input placeholder="123 Main Street" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City/Town *</FormLabel>
                            <FormControl>
                              <Input placeholder="Hull" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="postcode"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Postcode *</FormLabel>
                            <FormControl>
                              <Input placeholder="HU1 1AA" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="interests"
                      render={() => (
                        <FormItem>
                          <div className="mb-4">
                            <FormLabel>Areas of Interest *</FormLabel>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {interestOptions.map((option) => (
                              <FormField
                                key={option.id}
                                control={form.control}
                                name="interests"
                                render={({ field }) => {
                                  return (
                                    <FormItem
                                      key={option.id}
                                      className="flex flex-row items-start space-x-3 space-y-0"
                                    >
                                      <FormControl>
                                        <Checkbox
                                          checked={field.value?.includes(option.id)}
                                          onCheckedChange={(checked) => {
                                            return checked
                                              ? field.onChange([...field.value, option.id])
                                              : field.onChange(
                                                  field.value?.filter(
                                                    (value) => value !== option.id
                                                  )
                                                );
                                          }}
                                        />
                                      </FormControl>
                                      <FormLabel className="font-normal cursor-pointer">
                                        {option.label}
                                      </FormLabel>
                                    </FormItem>
                                  );
                                }}
                              />
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="availability"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Availability *</FormLabel>
                          <Select 
                            onValueChange={field.onChange} 
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select your availability" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="weekdays">Weekdays</SelectItem>
                              <SelectItem value="evenings">Evenings</SelectItem>
                              <SelectItem value="weekends">Weekends</SelectItem>
                              <SelectItem value="flexible">Flexible</SelectItem>
                              <SelectItem value="oncall">On-call (emergency response)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="experience"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Relevant Experience</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Please describe any relevant experience you have (e.g. animal care, first aid, driving, etc.)" 
                              className="min-h-[100px]"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="motivation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Why do you want to volunteer with us? *</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Please tell us why you'd like to join our team and what you hope to contribute." 
                              className="min-h-[120px]"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="agreeTerms"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>
                              I agree to the volunteer terms and conditions *
                            </FormLabel>
                            <p className="text-sm text-neutral-500">
                              By checking this box, you agree to our volunteer terms and privacy policy.
                            </p>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-primary/90 text-white py-3 px-6 rounded-full font-semibold transition duration-300"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Submit Application"
                      )}
                    </Button>
                  </form>
                </Form>
              </div>
            ) : (
              <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8 mt-8 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-check text-green-600 text-3xl"></i>
                </div>
                <h2 className="text-2xl font-bold mb-4 text-primary font-heading">Application Submitted!</h2>
                <p className="text-lg mb-8">
                  Thank you for your interest in volunteering with The Wildlife Alliance. We've received your application and will be in touch soon.
                </p>
                <div className="bg-neutral-100 p-6 rounded-lg mb-8">
                  <h3 className="font-semibold mb-4">What happens next?</h3>
                  <ol className="text-left space-y-3">
                    <li className="flex items-start">
                      <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">1</span>
                      <span>We'll review your application within 5-7 working days</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">2</span>
                      <span>You'll receive an email to arrange an initial phone call</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">3</span>
                      <span>If suitable, we'll invite you for an induction session</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">4</span>
                      <span>You'll start with a trial volunteering period</span>
                    </li>
                  </ol>
                </div>
                <p className="mb-6">
                  If you have any questions in the meantime, please email us at <a href="mailto:wildlifealliance22@outlook.com" className="text-primary hover:underline">wildlifealliance22@outlook.com</a>
                </p>
                <Button 
                  onClick={() => window.location.href = '/'}
                  className="bg-primary hover:bg-primary/90 text-white py-3 px-8 rounded-full font-semibold transition duration-300"
                >
                  Return to Home Page
                </Button>
              </div>
            )}
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-primary font-heading">Why Volunteer With Us?</h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <i className="fas fa-paw text-primary text-xl"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Make a Difference</h3>
                      <p className="text-neutral-700">
                        Your time directly helps us rescue, rehabilitate and release injured and orphaned wildlife back into their natural habitats.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <i className="fas fa-graduation-cap text-primary text-xl"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Learn New Skills</h3>
                      <p className="text-neutral-700">
                        Develop valuable skills in animal care, wildlife rescue, rehabilitation techniques, and conservation practices.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <i className="fas fa-users text-primary text-xl"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Join Our Community</h3>
                      <p className="text-neutral-700">
                        Become part of a passionate team dedicated to protecting and preserving the wildlife in Hull and East Yorkshire.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <img 
                  src="/assets/image_1747657368246.png" 
                  alt="Wildlife Alliance volunteers" 
                  className="rounded-xl shadow-md w-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-neutral-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4 text-primary font-heading">Volunteer FAQs</h2>
            <p className="max-w-3xl mx-auto text-lg text-neutral-700 mb-12">
              Common questions about volunteering with The Wildlife Alliance
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-5xl mx-auto">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-lg mb-2 text-primary">How much time do I need to commit?</h3>
                <p className="text-neutral-700">
                  We appreciate any time you can give, but typically ask for a minimum commitment of 4 hours per week. Some roles, particularly animal care, may require more regular attendance.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-lg mb-2 text-primary">Do I need previous experience?</h3>
                <p className="text-neutral-700">
                  No previous experience is necessary for most roles. We provide all necessary training. Your enthusiasm and willingness to learn are what matter most!
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-lg mb-2 text-primary">Is there an age requirement?</h3>
                <p className="text-neutral-700">
                  Volunteers must be at least 18 years old for regular positions. We occasionally offer supervised opportunities for those aged 16-17 with parental consent.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-lg mb-2 text-primary">What training will I receive?</h3>
                <p className="text-neutral-700">
                  All volunteers receive a comprehensive induction and role-specific training. Ongoing support is provided, with regular opportunities to develop new skills.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-lg mb-2 text-primary">Will I work directly with animals?</h3>
                <p className="text-neutral-700">
                  Some volunteer roles involve direct animal care, while others focus on support functions. We try to match volunteers with their interests, but all roles contribute to our mission.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-lg mb-2 text-primary">Do volunteers need their own transportation?</h3>
                <p className="text-neutral-700">
                  For center-based roles, you'll need your own transportation to reach our facility in Walkington. Rescue team volunteers typically need their own vehicle to respond to callouts.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Volunteer;