import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackButton from "@/components/shared/BackButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Legacy = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="py-12 bg-neutral-50">
          <div className="container mx-auto px-4">
            <BackButton />
            
            <div className="mt-8 text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Legacy Giving</h1>
              <p className="max-w-3xl mx-auto text-lg text-neutral-700 mb-8">
                Leave a lasting gift to protect wildlife in Hull and East Yorkshire for generations to come. Your legacy will help ensure our vital rescue and conservation work continues.
              </p>
            </div>

            <div className="mt-12 bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-8 md:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-primary font-heading">Why Leave a Legacy?</h2>
                    <p className="text-neutral-700 mb-6">
                      By remembering The Wildlife Alliance in your will, you're helping to ensure that our vital work rescuing, rehabilitating and releasing injured and orphaned wildlife can continue long into the future.
                    </p>
                    <p className="text-neutral-700 mb-6">
                      Your gift, no matter how large or small, will make a real difference to wildlife in need across Hull and East Yorkshire. It's a powerful way to leave a lasting mark on the natural world and the community you care about.
                    </p>
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-6">
                      <h3 className="font-semibold mb-3 text-primary">Your legacy could help us to:</h3>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <i className="fas fa-paw text-primary mt-1 mr-3"></i>
                          <span>Rescue and rehabilitate more injured and orphaned wildlife</span>
                        </li>
                        <li className="flex items-start">
                          <i className="fas fa-paw text-primary mt-1 mr-3"></i>
                          <span>Purchase essential equipment and supplies for our rescue center</span>
                        </li>
                        <li className="flex items-start">
                          <i className="fas fa-paw text-primary mt-1 mr-3"></i>
                          <span>Expand our facilities to help more animals in need</span>
                        </li>
                        <li className="flex items-start">
                          <i className="fas fa-paw text-primary mt-1 mr-3"></i>
                          <span>Run educational programs to promote wildlife conservation</span>
                        </li>
                        <li className="flex items-start">
                          <i className="fas fa-paw text-primary mt-1 mr-3"></i>
                          <span>Train more wildlife rescue volunteers in our community</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  
                  <div>
                    <img 
                      src="/assets/image_1747657288199.png" 
                      alt="Hedgehog being rehabilitated" 
                      className="rounded-xl shadow-md w-full h-auto"
                    />
                    <div className="mt-6 p-6 bg-accent/10 rounded-lg border border-accent/20">
                      <h3 className="font-semibold mb-3 text-accent">A gift in your will can help secure the future of local wildlife</h3>
                      <p className="text-neutral-700 italic">
                        "We are incredibly grateful to those who remember our work in their will. These generous gifts enable us to plan for the future with confidence, knowing we can continue to be there for wildlife when they need us most."
                      </p>
                      <p className="mt-3 font-medium">— The Wildlife Alliance Team</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6 text-primary font-heading text-center">Types of Legacy Gifts</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                  <div className="h-3 bg-primary"></div>
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <i className="fas fa-percentage text-primary text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-primary text-center font-heading">Residuary Legacy</h3>
                    <p className="text-neutral-700 mb-4 text-center">
                      A gift of all or part of what remains of your estate after all other gifts, debts and expenses have been paid.
                    </p>
                    <p className="text-sm text-neutral-500 text-center">
                      This type of gift maintains its value over time and is not affected by inflation.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                  <div className="h-3 bg-primary"></div>
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <i className="fas fa-pound-sign text-primary text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-primary text-center font-heading">Pecuniary Legacy</h3>
                    <p className="text-neutral-700 mb-4 text-center">
                      A fixed sum of money specified in your will, which you wish to give to The Wildlife Alliance.
                    </p>
                    <p className="text-sm text-neutral-500 text-center">
                      Consider index-linking this type of gift to protect it against inflation over time.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                  <div className="h-3 bg-primary"></div>
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <i className="fas fa-gift text-primary text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-primary text-center font-heading">Specific Legacy</h3>
                    <p className="text-neutral-700 mb-4 text-center">
                      A particular item of value that you wish to leave to The Wildlife Alliance, such as property, artwork, or jewelry.
                    </p>
                    <p className="text-sm text-neutral-500 text-center">
                      Please contact us in advance if you're considering this type of gift.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="mt-16 bg-white p-8 rounded-xl shadow-sm">
              <h2 className="text-2xl font-bold mb-6 text-primary font-heading">Frequently Asked Questions</h2>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-left">
                    How do I include The Wildlife Alliance in my will?
                  </AccordionTrigger>
                  <AccordionContent>
                    <p>To include The Wildlife Alliance in your will, you'll need to provide your solicitor with our charity name, address, and charity number when drawing up your will. We recommend using the following wording:</p>
                    <p className="mt-2 p-3 bg-neutral-50 rounded-md italic">
                      "I give [the residue of my estate / the sum of £X / the specified items] to The Wildlife Alliance, Walkington, East Yorkshire, HU17 for its general charitable purposes, and I declare that the receipt of the treasurer or other proper officer shall be a full and sufficient discharge to my executors."
                    </p>
                    <p className="mt-2">
                      We always recommend consulting a solicitor when making or amending your will to ensure your wishes are properly documented.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-left">
                    Can I specify how my legacy gift is used?
                  </AccordionTrigger>
                  <AccordionContent>
                    <p>
                      While we prefer unrestricted gifts that allow us to direct funds where they're most needed, we understand that you may have a specific area of our work that you'd like to support. If you wish to restrict your gift to a particular purpose, please contact us first to discuss your wishes to ensure we can honor them.
                    </p>
                    <p className="mt-2">
                      If you choose to restrict your gift, it's helpful to add the following wording: "If at the time of my death it is not possible to use my gift for this purpose, I declare that it may be used for the general charitable purposes of The Wildlife Alliance."
                    </p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-left">
                    Are there tax benefits to leaving a charitable legacy?
                  </AccordionTrigger>
                  <AccordionContent>
                    <p>
                      Yes, legacies to registered charities are exempt from inheritance tax in the UK. This means the value of your gift to The Wildlife Alliance will be deducted from your estate before inheritance tax is calculated.
                    </p>
                    <p className="mt-2">
                      Furthermore, if you leave 10% or more of the net value of your estate to charity, the rate of inheritance tax on the remainder of your estate may be reduced from 40% to 36%.
                    </p>
                    <p className="mt-2">
                      We recommend consulting with a financial advisor or solicitor for personalized advice on the tax implications of your legacy gift.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-4">
                  <AccordionTrigger className="text-left">
                    Can I change my will if I've already made one?
                  </AccordionTrigger>
                  <AccordionContent>
                    <p>
                      Yes, you can add a legacy gift to The Wildlife Alliance to an existing will by using a document called a codicil, which is a supplement that explains, modifies, or revokes part of an existing will. This is a simpler process than rewriting your entire will.
                    </p>
                    <p className="mt-2">
                      However, for significant changes, it may be advisable to create a new will. A solicitor can advise on the best approach for your circumstances.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-5">
                  <AccordionTrigger className="text-left">
                    Will I be recognized for my legacy gift?
                  </AccordionTrigger>
                  <AccordionContent>
                    <p>
                      We respect the privacy of all our supporters. Some people prefer their legacy gift to remain anonymous, while others are happy for their generosity to be recognized or to inspire others.
                    </p>
                    <p className="mt-2">
                      If you're comfortable letting us know about your plans to leave a legacy gift, we'd love to thank you personally and keep you updated about our work. We can also discuss any wishes you may have regarding recognition of your gift.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            <div className="mt-16 bg-primary/5 rounded-xl p-8 border border-primary/20">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-3 text-primary font-heading">Get in Touch</h2>
                <p className="max-w-2xl mx-auto text-neutral-700">
                  If you're considering leaving a gift to The Wildlife Alliance in your will, or have any questions about legacy giving, we'd be happy to help.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <Card className="overflow-hidden">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4 text-primary">Contact Us</h3>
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
                    <h3 className="text-lg font-semibold mb-4 text-primary">Request Our Legacy Guide</h3>
                    <p className="mb-6 text-neutral-700">
                      For more detailed information about leaving a gift in your will, request our free legacy information pack.
                    </p>
                    <Button asChild className="mt-auto bg-primary hover:bg-primary/90">
                      <a href="mailto:wildlifealliance22@outlook.com?subject=Legacy%20Information%20Pack%20Request">
                        Request Legacy Pack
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

export default Legacy;