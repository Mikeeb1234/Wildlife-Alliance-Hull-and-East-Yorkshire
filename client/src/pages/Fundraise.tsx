import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackButton from "@/components/shared/BackButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Fundraise = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="py-12 bg-neutral-50">
          <div className="container mx-auto px-4">
            <BackButton />
            
            <div className="mt-8 text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Fundraise For Us</h1>
              <p className="max-w-3xl mx-auto text-lg text-neutral-700 mb-8">
                Help support our wildlife rescue and rehabilitation work by organizing your own fundraising event or challenge.
              </p>
            </div>

            <div className="mt-12 bg-white rounded-xl shadow-md overflow-hidden">
              <div className="p-8 md:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-primary font-heading">Why Fundraise For Us?</h2>
                    <p className="text-neutral-700 mb-6">
                      By choosing to fundraise for The Wildlife Alliance, you're directly helping us rescue, rehabilitate and release injured and orphaned wildlife across Hull and East Yorkshire.
                    </p>
                    <p className="text-neutral-700 mb-6">
                      Every pound you raise makes a real difference to the animals in our care, providing food, medication, specialist equipment, and comfortable accommodation during their recovery.
                    </p>
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
                      <h3 className="font-semibold mb-3 text-primary">Your fundraising could help us:</h3>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                            <span className="text-primary font-bold">£15</span>
                          </div>
                          <span className="mt-1">Feed an orphaned hedgehog for a week</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                            <span className="text-primary font-bold">£25</span>
                          </div>
                          <span className="mt-1">Purchase medication for injured wildlife</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                            <span className="text-primary font-bold">£50</span>
                          </div>
                          <span className="mt-1">Buy equipment for our rescue team</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                            <span className="text-primary font-bold">£100</span>
                          </div>
                          <span className="mt-1">Help expand our rehabilitation facilities</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  
                  <div>
                    <img 
                      src="/assets/image_1747657328073.png" 
                      alt="Fundraising for wildlife" 
                      className="rounded-xl shadow-md w-full h-auto mb-6"
                    />
                    <div className="p-6 bg-accent/10 rounded-lg border border-accent/20">
                      <h3 className="font-semibold mb-3 text-accent">Join our community of fundraisers</h3>
                      <p className="text-neutral-700">
                        From bake sales to sponsored challenges, our supporters have raised thousands of pounds to help local wildlife. Every fundraiser makes a difference, no matter how big or small.
                      </p>
                      <div className="mt-4">
                        <Button asChild className="bg-accent hover:bg-accent/90">
                          <a href="mailto:wildlifealliance22@outlook.com?subject=Fundraising%20Inquiry">
                            Contact Our Fundraising Team
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6 text-primary font-heading text-center">Fundraising Ideas</h2>
              
              <Tabs defaultValue="individual" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-8">
                  <TabsTrigger value="individual" className="text-base">Individual</TabsTrigger>
                  <TabsTrigger value="group" className="text-base">Groups & Schools</TabsTrigger>
                  <TabsTrigger value="business" className="text-base">Businesses</TabsTrigger>
                </TabsList>
                
                <TabsContent value="individual" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                      <div className="h-40 overflow-hidden">
                        <img 
                          src="/assets/image_1747657389905.png" 
                          alt="Sponsored challenge" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-3 text-primary font-heading">Sponsored Challenge</h3>
                        <p className="text-neutral-700 mb-4">
                          Run, walk, cycle, swim, or create your own challenge and ask friends and family to sponsor you.
                        </p>
                        <ul className="text-sm space-y-1 mb-4">
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>5K or 10K run</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Swimming challenge</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Cycle ride</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Walking challenge</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                    
                    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                      <div className="h-40 overflow-hidden">
                        <img 
                          src="/assets/image_1747657341142.png" 
                          alt="Personal event" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-3 text-primary font-heading">Personal Event</h3>
                        <p className="text-neutral-700 mb-4">
                          Host a fundraising event and invite your friends, family, and colleagues to attend and donate.
                        </p>
                        <ul className="text-sm space-y-1 mb-4">
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Coffee morning</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Bake sale</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Garden party</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Quiz night</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                    
                    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                      <div className="h-40 overflow-hidden">
                        <img 
                          src="/assets/image_1747657303916.png" 
                          alt="Give something up" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-3 text-primary font-heading">Give Something Up</h3>
                        <p className="text-neutral-700 mb-4">
                          Give up something you enjoy for a period of time and donate the money you save to wildlife rescue.
                        </p>
                        <ul className="text-sm space-y-1 mb-4">
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Coffee or takeaways</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Social media</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Chocolate or sweets</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Alcohol</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="group" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                      <div className="h-40 overflow-hidden">
                        <img 
                          src="/assets/image_1747657368246.png" 
                          alt="School fundraiser" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-3 text-primary font-heading">School Wildlife Day</h3>
                        <p className="text-neutral-700 mb-4">
                          Organize a wildlife-themed day at school with educational activities and fundraising.
                        </p>
                        <ul className="text-sm space-y-1 mb-4">
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Non-uniform day</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Wildlife art competition</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Wildlife quiz</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Sponsored silence</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                    
                    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                      <div className="h-40 overflow-hidden">
                        <img 
                          src="/assets/image_1747660440279.png" 
                          alt="Community event" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-3 text-primary font-heading">Community Fair</h3>
                        <p className="text-neutral-700 mb-4">
                          Host a community fair or fete with stalls, games, and activities to raise funds.
                        </p>
                        <ul className="text-sm space-y-1 mb-4">
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Craft stalls</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Food and drink sales</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Tombola and raffles</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Wildlife information stand</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                    
                    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                      <div className="h-40 overflow-hidden">
                        <img 
                          src="/assets/image_1747657288199.png" 
                          alt="Group challenge" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-3 text-primary font-heading">Group Challenge</h3>
                        <p className="text-neutral-700 mb-4">
                          Take on a challenge as a group and get sponsored for your efforts.
                        </p>
                        <ul className="text-sm space-y-1 mb-4">
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Sponsored walk or hike</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Relay race</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>24-hour challenge</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Nature clean-up</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="business" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                      <div className="h-40 overflow-hidden">
                        <img 
                          src="/assets/image_1747660377748.png" 
                          alt="Office fundraiser" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-3 text-primary font-heading">Office Fundraiser</h3>
                        <p className="text-neutral-700 mb-4">
                          Engage your colleagues with fun workplace fundraising activities.
                        </p>
                        <ul className="text-sm space-y-1 mb-4">
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Dress down day</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Office bake-off</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Sweepstakes</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Office quiz</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                    
                    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                      <div className="h-40 overflow-hidden">
                        <img 
                          src="/assets/image_1747657368246.png" 
                          alt="Team challenge" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-3 text-primary font-heading">Team Challenge</h3>
                        <p className="text-neutral-700 mb-4">
                          Build teamwork while raising money with a sponsored team challenge.
                        </p>
                        <ul className="text-sm space-y-1 mb-4">
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Step challenge</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Cycle to work challenge</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Team volunteering day</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Team sports event</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                    
                    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                      <div className="h-40 overflow-hidden">
                        <img 
                          src="/assets/image_1747657303916.png" 
                          alt="Corporate sponsorship" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-3 text-primary font-heading">Corporate Partnership</h3>
                        <p className="text-neutral-700 mb-4">
                          Develop a longer-term partnership with regular fundraising activities.
                        </p>
                        <ul className="text-sm space-y-1 mb-4">
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Charity of the year</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Matched fundraising</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Payroll giving</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fas fa-check text-primary mt-1 mr-2"></i>
                            <span>Sponsor an enclosure</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            <div className="mt-16 bg-white p-8 rounded-xl shadow-sm max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-primary font-heading text-center">How We Can Support You</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-primary">Fundraising Support</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <i className="fas fa-file-alt text-primary"></i>
                      </div>
                      <div>
                        <h4 className="font-medium">Fundraising Pack</h4>
                        <p className="text-neutral-700 text-sm">
                          We can provide a comprehensive fundraising pack with ideas, tips, and resources to help you raise as much as possible.
                        </p>
                      </div>
                    </li>
                    
                    <li className="flex items-start">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <i className="fas fa-bullhorn text-primary"></i>
                      </div>
                      <div>
                        <h4 className="font-medium">Publicity</h4>
                        <p className="text-neutral-700 text-sm">
                          We can help promote your fundraiser through our social media channels and website, reaching our supporters.
                        </p>
                      </div>
                    </li>
                    
                    <li className="flex items-start">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <i className="fas fa-image text-primary"></i>
                      </div>
                      <div>
                        <h4 className="font-medium">Logos & Materials</h4>
                        <p className="text-neutral-700 text-sm">
                          Access to our logos, images, and promotional materials to help you create posters and online content.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-primary">Getting Started</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <i className="fas fa-envelope text-primary"></i>
                      </div>
                      <div>
                        <h4 className="font-medium">Contact Us</h4>
                        <p className="text-neutral-700 text-sm">
                          Email us at <a href="mailto:wildlifealliance22@outlook.com" className="text-primary hover:underline">wildlifealliance22@outlook.com</a> to let us know about your fundraising plans.
                        </p>
                      </div>
                    </li>
                    
                    <li className="flex items-start">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <i className="fas fa-clipboard-list text-primary"></i>
                      </div>
                      <div>
                        <h4 className="font-medium">Register Your Event</h4>
                        <p className="text-neutral-700 text-sm">
                          Fill out our simple fundraising form so we can support you and provide any materials you need.
                        </p>
                      </div>
                    </li>
                    
                    <li className="flex items-start">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <i className="fas fa-donate text-primary"></i>
                      </div>
                      <div>
                        <h4 className="font-medium">Collecting Donations</h4>
                        <p className="text-neutral-700 text-sm">
                          We can advise on the best ways to collect and send donations, including online fundraising platforms.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <Button asChild className="bg-primary hover:bg-primary/90 px-6">
                  <a href="mailto:wildlifealliance22@outlook.com?subject=Fundraising%20Inquiry">
                    Start Your Fundraising Journey
                  </a>
                </Button>
              </div>
            </div>

            <div className="mt-16 bg-primary/5 rounded-xl p-8 border border-primary/20 max-w-4xl mx-auto">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold mb-3 text-primary font-heading">Share Your Success</h2>
                <p className="text-neutral-700">
                  We'd love to hear about your fundraising achievements and share your story to inspire others.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-sm">
                    <i className="fab fa-facebook-f text-primary text-xl"></i>
                  </div>
                  <h3 className="font-semibold mb-2">Tag Us On Social Media</h3>
                  <p className="text-sm text-neutral-600">
                    Share your photos and updates on Facebook and tag us @TheWildlifeAlliance
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-sm">
                    <i className="fas fa-camera text-primary text-xl"></i>
                  </div>
                  <h3 className="font-semibold mb-2">Send Us Your Photos</h3>
                  <p className="text-sm text-neutral-600">
                    Email your fundraising photos to us so we can celebrate your success
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-sm">
                    <i className="fas fa-quote-right text-primary text-xl"></i>
                  </div>
                  <h3 className="font-semibold mb-2">Share Your Story</h3>
                  <p className="text-sm text-neutral-600">
                    Tell us about your fundraising experience to inspire others
                  </p>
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

export default Fundraise;