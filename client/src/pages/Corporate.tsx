import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackButton from "@/components/shared/BackButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Corporate = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="py-12 bg-neutral-50">
          <div className="container mx-auto px-4">
            <BackButton />
            
            <div className="mt-8 text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Corporate Partnerships</h1>
              <p className="max-w-3xl mx-auto text-lg text-neutral-700 mb-8">
                Partner with The Wildlife Alliance to make a meaningful difference to wildlife conservation in Hull and East Yorkshire while enhancing your brand's commitment to environmental stewardship.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-2xl font-bold mb-6 text-primary font-heading">Why Partner With Us?</h2>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <i className="fas fa-leaf text-primary"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Local Impact</h3>
                      <p className="text-neutral-700">
                        Your support directly helps wildlife in Hull and East Yorkshire, creating a positive impact in your local community.
                      </p>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <i className="fas fa-users text-primary"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Enhanced Brand Reputation</h3>
                      <p className="text-neutral-700">
                        Demonstrate your commitment to environmental responsibility and wildlife conservation to customers and stakeholders.
                      </p>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <i className="fas fa-handshake text-primary"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Employee Engagement</h3>
                      <p className="text-neutral-700">
                        Provide meaningful volunteering and team-building opportunities that boost staff morale and satisfaction.
                      </p>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <i className="fas fa-bullhorn text-primary"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Marketing and PR Opportunities</h3>
                      <p className="text-neutral-700">
                        Gain visibility through our website, social media, and events while creating compelling content for your own channels.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              
              <div>
                <img 
                  src="/assets/image_1747657368246.png" 
                  alt="Corporate volunteering with wildlife" 
                  className="rounded-xl shadow-md w-full h-auto"
                />
              </div>
            </div>

            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6 text-primary font-heading text-center">Partnership Opportunities</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-lg">
                  <div className="h-3 bg-primary"></div>
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <i className="fas fa-pound-sign text-primary text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-primary text-center font-heading">Financial Support</h3>
                    <ul className="mb-6 space-y-2">
                      <li className="flex items-start">
                        <i className="fas fa-check text-primary mt-1 mr-2"></i>
                        <span className="text-neutral-700">Annual corporate sponsorship</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-primary mt-1 mr-2"></i>
                        <span className="text-neutral-700">Matched employee fundraising</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-primary mt-1 mr-2"></i>
                        <span className="text-neutral-700">Sponsorship of specific projects</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-primary mt-1 mr-2"></i>
                        <span className="text-neutral-700">Event funding and sponsorship</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-lg">
                  <div className="h-3 bg-secondary"></div>
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-secondary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <i className="fas fa-hands-helping text-secondary text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-primary text-center font-heading">In-Kind Support</h3>
                    <ul className="mb-6 space-y-2">
                      <li className="flex items-start">
                        <i className="fas fa-check text-secondary mt-1 mr-2"></i>
                        <span className="text-neutral-700">Pro bono professional services</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-secondary mt-1 mr-2"></i>
                        <span className="text-neutral-700">Equipment and supplies donation</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-secondary mt-1 mr-2"></i>
                        <span className="text-neutral-700">Facility or venue provision</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-secondary mt-1 mr-2"></i>
                        <span className="text-neutral-700">Product donations for auctions</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-lg">
                  <div className="h-3 bg-accent"></div>
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-accent/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <i className="fas fa-users-cog text-accent text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-primary text-center font-heading">Employee Engagement</h3>
                    <ul className="mb-6 space-y-2">
                      <li className="flex items-start">
                        <i className="fas fa-check text-accent mt-1 mr-2"></i>
                        <span className="text-neutral-700">Team volunteering days</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-accent mt-1 mr-2"></i>
                        <span className="text-neutral-700">Skill-sharing and mentorship</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-accent mt-1 mr-2"></i>
                        <span className="text-neutral-700">Payroll giving programs</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-accent mt-1 mr-2"></i>
                        <span className="text-neutral-700">Educational talks for staff</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="mt-16 bg-white p-8 rounded-xl shadow-sm">
              <h2 className="text-2xl font-bold mb-6 text-primary font-heading">Frequently Asked Questions</h2>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-left">
                    What size businesses do you partner with?
                  </AccordionTrigger>
                  <AccordionContent>
                    We welcome partnerships with businesses of all sizes, from local small enterprises to larger corporations. We can tailor our partnership approach to suit the scale and needs of your company.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-left">
                    How will our support be recognized?
                  </AccordionTrigger>
                  <AccordionContent>
                    Corporate partners are acknowledged on our website, social media platforms, and relevant printed materials. We can also provide regular updates, photos, and content for your own communications channels. For significant partnerships, we may offer naming opportunities for specific projects or facilities.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-left">
                    Can we organize a team volunteering day?
                  </AccordionTrigger>
                  <AccordionContent>
                    Yes, we offer bespoke team volunteering opportunities that provide meaningful experiences while supporting our work. These can range from habitat improvement projects to helping with fundraising events. Please note that for animal welfare reasons, direct animal care opportunities may be limited.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-4">
                  <AccordionTrigger className="text-left">
                    Is our donation tax-deductible?
                  </AccordionTrigger>
                  <AccordionContent>
                    As a registered charity, donations to The Wildlife Alliance are generally tax-deductible for UK businesses. We recommend consulting your financial advisor regarding the specific tax benefits applicable to your company.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-5">
                  <AccordionTrigger className="text-left">
                    Can you provide presentations for our staff?
                  </AccordionTrigger>
                  <AccordionContent>
                    Yes, we can arrange educational talks and presentations for your employees about local wildlife, conservation efforts, and our rescue work. These can be held at your premises or virtually, and can be tailored to your specific interests.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            <div className="mt-16 bg-primary/5 rounded-xl p-8 border border-primary/20">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-3 text-primary font-heading">Start a Conversation</h2>
                <p className="max-w-2xl mx-auto text-neutral-700">
                  We'd love to discuss how we can create a meaningful partnership that aligns with your company's values and objectives.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <Card className="overflow-hidden">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4 text-primary">Contact Our Partnership Team</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <i className="fas fa-envelope text-primary mt-1 mr-3"></i>
                        <div>
                          <p className="font-medium">Email</p>
                          <a href="mailto:wildlifealliance22@outlook.com" className="text-primary hover:underline">wildlifealliance22@outlook.com</a>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-phone text-primary mt-1 mr-3"></i>
                        <div>
                          <p className="font-medium">Phone</p>
                          <a href="tel:+447395909346" className="text-primary hover:underline">07395 909346</a>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-map-marker-alt text-primary mt-1 mr-3"></i>
                        <div>
                          <p className="font-medium">Location</p>
                          <p>Walkington, East Yorkshire, HU17</p>
                        </div>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card className="overflow-hidden">
                  <CardContent className="p-6 flex flex-col h-full">
                    <h3 className="text-lg font-semibold mb-4 text-primary">Request Information</h3>
                    <p className="mb-6 text-neutral-700">
                      Fill out our corporate inquiry form and we'll send you a detailed partnership pack with more information.
                    </p>
                    <Button asChild className="mt-auto bg-primary hover:bg-primary/90">
                      <a href="mailto:wildlifealliance22@outlook.com?subject=Corporate%20Partnership%20Inquiry">
                        Request Information Pack
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Corporate;