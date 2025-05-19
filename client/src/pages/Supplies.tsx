import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackButton from "@/components/shared/BackButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Supplies = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="py-12 bg-neutral-50">
          <div className="container mx-auto px-4">
            <BackButton />
            
            <div className="mt-8 text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Donate Supplies</h1>
              <p className="max-w-3xl mx-auto text-lg text-neutral-700 mb-8">
                Help us care for wildlife by donating essential supplies and equipment. Your contributions directly support our rescue and rehabilitation efforts.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-8 max-w-5xl mx-auto mt-10">
              <Tabs defaultValue="urgent" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-8">
                  <TabsTrigger value="urgent" className="text-base">Urgent Needs</TabsTrigger>
                  <TabsTrigger value="general" className="text-base">General Supplies</TabsTrigger>
                  <TabsTrigger value="medical" className="text-base">Medical & Care</TabsTrigger>
                </TabsList>
                
                <TabsContent value="urgent" className="space-y-6">
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                    <h2 className="text-lg font-semibold text-red-700 mb-2">Currently Most Needed</h2>
                    <p className="text-red-600">
                      These are our most urgent supply needs. Donations of these items would be particularly appreciated.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                            <i className="fas fa-paw text-red-600 text-xl"></i>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-1">Heating Pads & Heat Lamps</h3>
                            <p className="text-neutral-700 mb-2">
                              Essential for keeping orphaned and injured wildlife warm during recovery.
                            </p>
                            <ul className="list-disc list-inside text-sm text-neutral-600 space-y-1">
                              <li>Small animal heating pads (non-auto shutoff)</li>
                              <li>Ceramic heat emitters</li>
                              <li>Heat lamp fixtures</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                            <i className="fas fa-utensils text-red-600 text-xl"></i>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-1">Food & Formula</h3>
                            <p className="text-neutral-700 mb-2">
                              Specialized food items for different species under our care.
                            </p>
                            <ul className="list-disc list-inside text-sm text-neutral-600 space-y-1">
                              <li>Royal Canin Babycat Milk (for kittens)</li>
                              <li>Esbilac Puppy Milk Replacer</li>
                              <li>Hedgehog food (kibble)</li>
                              <li>Mealworms (live or dried)</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                            <i className="fas fa-tshirt text-red-600 text-xl"></i>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-1">Bedding & Nesting Materials</h3>
                            <p className="text-neutral-700 mb-2">
                              Soft materials for animal comfort and recovery.
                            </p>
                            <ul className="list-disc list-inside text-sm text-neutral-600 space-y-1">
                              <li>Fleece blankets (clean, no holes)</li>
                              <li>Small towels and washcloths</li>
                              <li>Vetbed or similar veterinary bedding</li>
                              <li>Unscented paper towels</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                            <i className="fas fa-box text-red-600 text-xl"></i>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-1">Cages & Carriers</h3>
                            <p className="text-neutral-700 mb-2">
                              Safe containment for transport and housing.
                            </p>
                            <ul className="list-disc list-inside text-sm text-neutral-600 space-y-1">
                              <li>Small animal carriers</li>
                              <li>Wire mesh cages (various sizes)</li>
                              <li>Pet crates (plastic or wire)</li>
                              <li>Aquariums with mesh lids</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="general" className="space-y-6">
                  <h2 className="text-xl font-semibold text-primary mb-4">General Supplies</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                            <i className="fas fa-broom text-primary text-xl"></i>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-1">Cleaning Supplies</h3>
                            <ul className="list-disc list-inside text-sm text-neutral-600 space-y-1">
                              <li>Unscented dish soap</li>
                              <li>Unscented laundry detergent</li>
                              <li>Paper towels</li>
                              <li>Hand sanitizer</li>
                              <li>Disposable gloves (nitrile, all sizes)</li>
                              <li>Disinfectant wipes (unscented)</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                            <i className="fas fa-tools text-primary text-xl"></i>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-1">Housing Equipment</h3>
                            <ul className="list-disc list-inside text-sm text-neutral-600 space-y-1">
                              <li>Food and water dishes (ceramic preferred)</li>
                              <li>Water bottles for cages</li>
                              <li>Pet beds (small)</li>
                              <li>Small animal toys</li>
                              <li>Exercise wheels (for hedgehogs)</li>
                              <li>Plastic storage bins with lids</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                            <i className="fas fa-seedling text-primary text-xl"></i>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-1">Feeding Supplies</h3>
                            <ul className="list-disc list-inside text-sm text-neutral-600 space-y-1">
                              <li>Syringes (1ml, 3ml, 5ml - no needles)</li>
                              <li>Pipettes and droppers</li>
                              <li>Baby bottles (small animal/pet)</li>
                              <li>Bottle brushes</li>
                              <li>Food scales (digital, gram precision)</li>
                              <li>Blenders (for food preparation)</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                            <i className="fas fa-plug text-primary text-xl"></i>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-1">Office & Administrative</h3>
                            <ul className="list-disc list-inside text-sm text-neutral-600 space-y-1">
                              <li>Printer paper and ink</li>
                              <li>Clipboards</li>
                              <li>Notepads and pens</li>
                              <li>Sharpie markers</li>
                              <li>Laminating pouches</li>
                              <li>Batteries (AA, AAA, C, D)</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="medical" className="space-y-6">
                  <h2 className="text-xl font-semibold text-primary mb-4">Medical & Care Supplies</h2>
                  
                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6">
                    <p className="text-yellow-700">
                      <strong>Note:</strong> For medications and specialized medical supplies, please contact us directly at <a href="mailto:wildlifealliance22@outlook.com" className="text-primary hover:underline">wildlifealliance22@outlook.com</a> to ensure we receive appropriate items based on current needs.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                            <i className="fas fa-first-aid text-primary text-xl"></i>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-1">First Aid Supplies</h3>
                            <ul className="list-disc list-inside text-sm text-neutral-600 space-y-1">
                              <li>Gauze pads (non-stick, various sizes)</li>
                              <li>Vet wrap/cohesive bandages</li>
                              <li>Medical tape (paper, cloth)</li>
                              <li>Cotton balls and swabs</li>
                              <li>Digital thermometers</li>
                              <li>Tweezers and scissors</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                            <i className="fas fa-spray-can text-primary text-xl"></i>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-1">Sanitizing & PPE</h3>
                            <ul className="list-disc list-inside text-sm text-neutral-600 space-y-1">
                              <li>Face masks (surgical/procedure)</li>
                              <li>Disposable aprons</li>
                              <li>Hand sanitizer (unscented)</li>
                              <li>Medical-grade disinfectants</li>
                              <li>Alcohol wipes</li>
                              <li>Scrub brushes (for cleaning)</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                            <i className="fas fa-stethoscope text-primary text-xl"></i>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-1">Monitoring Equipment</h3>
                            <ul className="list-disc list-inside text-sm text-neutral-600 space-y-1">
                              <li>Small animal scales (gram precision)</li>
                              <li>Incubation monitoring thermometers</li>
                              <li>Stethoscopes</li>
                              <li>Pulse oximeters (veterinary)</li>
                              <li>Infrared thermometers</li>
                              <li>Wildlife monitoring cameras</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                            <i className="fas fa-capsules text-primary text-xl"></i>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-1">Supplements & Nutrition</h3>
                            <ul className="list-disc list-inside text-sm text-neutral-600 space-y-1">
                              <li>Probiotics (veterinary grade)</li>
                              <li>Calcium supplements</li>
                              <li>Vitamin supplements (veterinary)</li>
                              <li>Electrolyte solutions</li>
                              <li>Critical care formulas</li>
                              <li>Recovery formulas</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            <div className="mt-16 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-primary font-heading text-center">How to Donate Supplies</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="bg-white rounded-xl shadow-sm overflow-hidden border-t-4 border-primary transition-all duration-300 hover:shadow-md">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <i className="fas fa-map-marker-alt text-primary text-2xl"></i>
                    </div>
                    <h3 className="font-semibold text-lg mb-3">Drop Off</h3>
                    <p className="text-neutral-700 mb-4">
                      Bring donations to our center in Walkington, East Yorkshire, HU17. Please call ahead to arrange a convenient time.
                    </p>
                    <a 
                      href="tel:+447395909346" 
                      className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
                    >
                      <i className="fas fa-phone mr-2"></i>
                      07395 909346
                    </a>
                  </CardContent>
                </Card>
                
                <Card className="bg-white rounded-xl shadow-sm overflow-hidden border-t-4 border-primary transition-all duration-300 hover:shadow-md">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <i className="fas fa-calendar-alt text-primary text-2xl"></i>
                    </div>
                    <h3 className="font-semibold text-lg mb-3">Collection</h3>
                    <p className="text-neutral-700 mb-4">
                      We may be able to collect larger donations within the East Yorkshire area. Please contact us to arrange.
                    </p>
                    <a 
                      href="mailto:wildlifealliance22@outlook.com" 
                      className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
                    >
                      <i className="fas fa-envelope mr-2"></i>
                      Email Us
                    </a>
                  </CardContent>
                </Card>
                
                <Card className="bg-white rounded-xl shadow-sm overflow-hidden border-t-4 border-primary transition-all duration-300 hover:shadow-md">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <i className="fas fa-shopping-basket text-primary text-2xl"></i>
                    </div>
                    <h3 className="font-semibold text-lg mb-3">Online Orders</h3>
                    <p className="text-neutral-700 mb-4">
                      Order items online and have them delivered directly to our center. Contact us for our delivery address.
                    </p>
                    <a 
                      href="https://www.facebook.com/TheWildlifeAlliance" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
                    >
                      <i className="fab fa-facebook mr-2"></i>
                      Message on Facebook
                    </a>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Button asChild>
                <a href="/donate" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-3">
                  Prefer to Donate Funds?
                </a>
              </Button>
              <p className="mt-4 text-neutral-600">
                If you prefer to make a monetary donation, this allows us to purchase exactly what we need when we need it.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Supplies;