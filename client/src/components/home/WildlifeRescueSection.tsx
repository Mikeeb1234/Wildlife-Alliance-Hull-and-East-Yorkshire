const WildlifeRescueSection = () => {
  return (
    <section id="rescue" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Wildlife Rescue Information</h2>
          <p className="max-w-3xl mx-auto text-lg text-neutral-700">
            Found an injured or orphaned wild animal? Here's what you need to know to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-neutral-100 rounded-xl p-8 shadow-md">
              <h3 className="text-2xl font-bold mb-4 text-primary font-heading">What To Do If You Find Wildlife In Need</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-primary text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center mr-4 mt-1">1</div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Ensure Your Safety</h4>
                    <p className="text-neutral-700">Wild animals may be frightened and can cause injury. Keep your distance and avoid handling unless absolutely necessary.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-primary text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center mr-4 mt-1">2</div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Call Our Emergency Helpline</h4>
                    <p className="text-neutral-700">Contact our 24/7 rescue line at <a href="tel:+441482765361" className="text-primary font-medium">01482 765361</a> for guidance specific to the situation.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-primary text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center mr-4 mt-1">3</div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Temporary Care</h4>
                    <p className="text-neutral-700">If advised, place the animal in a secure, ventilated box with a towel. Keep in a quiet, warm place away from children and pets.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-primary text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center mr-4 mt-1">4</div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Avoid Food and Water</h4>
                    <p className="text-neutral-700">Unless specifically instructed by our team, do not offer food or water as this could harm the animal further.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-yellow-100 rounded-lg border border-yellow-300">
                <h4 className="font-semibold mb-2 text-yellow-800"><i className="fas fa-exclamation-circle mr-2"></i>Important Note</h4>
                <p className="text-yellow-800">
                  Not all young animals found alone are orphaned. Many species leave their young while foraging. Call us for advice before intervening.
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-neutral-100 rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-3 text-primary font-heading">Common British Wildlife</h3>
                <ul className="space-y-2">
                  <li className="flex items-center"><i className="fas fa-paw text-primary mr-2"></i> Hedgehogs</li>
                  <li className="flex items-center"><i className="fas fa-paw text-primary mr-2"></i> Foxes</li>
                  <li className="flex items-center"><i className="fas fa-paw text-primary mr-2"></i> Badgers</li>
                  <li className="flex items-center"><i className="fas fa-feather text-primary mr-2"></i> Birds of prey</li>
                  <li className="flex items-center"><i className="fas fa-feather text-primary mr-2"></i> Garden birds</li>
                  <li className="flex items-center"><i className="fas fa-paw text-primary mr-2"></i> Deer</li>
                  <li className="flex items-center"><i className="fas fa-paw text-primary mr-2"></i> Squirrels</li>
                  <li className="flex items-center"><i className="fas fa-frog text-primary mr-2"></i> Amphibians</li>
                </ul>
              </div>
              
              <div className="bg-neutral-100 rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-3 text-primary font-heading">Our Services</h3>
                <ul className="space-y-2">
                  <li className="flex items-center"><i className="fas fa-ambulance text-primary mr-2"></i> <span className="text-red-600 font-semibold">24/7</span> rescue response</li>
                  <li className="flex items-center"><i className="fas fa-clinic-medical text-primary mr-2"></i> Wildlife hospital</li>
                  <li className="flex items-center"><i className="fas fa-home text-primary mr-2"></i> Rehabilitation facilities</li>
                  <li className="flex items-center"><i className="fas fa-phone text-primary mr-2"></i> Wildlife advice helpline</li>
                  <li className="flex items-center"><i className="fas fa-chalkboard-teacher text-primary mr-2"></i> Educational programs</li>
                  <li className="flex items-center"><i className="fas fa-hands-helping text-primary mr-2"></i> Volunteer opportunities</li>
                  <li className="flex items-center"><i className="fas fa-tree text-primary mr-2"></i> Habitat conservation</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div>
            <div className="bg-primary text-white rounded-xl overflow-hidden shadow-md">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-4 font-heading">Emergency Contact</h3>
                <div className="bg-white/10 p-4 rounded-lg mb-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                      <i className="fas fa-phone-alt text-primary text-xl"></i>
                    </div>
                    <div>
                      <p className="text-sm"><span className="text-red-600 font-semibold">24/7</span> Wildlife Rescue Hotline</p>
                      <a href="tel:+441482765361" className="text-xl font-bold hover:underline">01482 765361</a>
                    </div>
                  </div>
                </div>
                
                <h4 className="font-semibold mb-2">When to Call Us:</h4>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <i className="fas fa-check-circle mt-1 mr-2"></i>
                    <span>Injured or sick wildlife</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check-circle mt-1 mr-2"></i>
                    <span>Orphaned animals</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check-circle mt-1 mr-2"></i>
                    <span>Wildlife in immediate danger</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check-circle mt-1 mr-2"></i>
                    <span>Advice on wildlife encounters</span>
                  </li>
                </ul>
                
                <a href="#contact" className="block w-full bg-white text-primary text-center py-3 rounded-lg font-semibold hover:bg-neutral-100 transition duration-300">Contact Us Online</a>
              </div>
            </div>
            
            <div className="mt-6 rounded-xl overflow-hidden shadow-md bg-neutral-50">
              <div className="p-1 text-center">
                <h4 className="text-lg font-semibold text-primary">Hedgehog Rehabilitation</h4>
                <img 
                  src="/assets/image_1747660440279.png" 
                  alt="Wildlife rehabilitation - hedgehog" 
                  className="w-full h-auto object-contain mx-auto"
                />
              </div>
            </div>
            
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="rounded-xl overflow-hidden shadow-md bg-neutral-50">
                <div className="p-1 text-center">
                  <h4 className="text-sm font-semibold text-primary">Deer Rehabilitation</h4>
                  <img 
                    src="/assets/image_1747660377748.png" 
                    alt="Wildlife rehabilitation - deer" 
                    className="h-32 object-cover mx-auto"
                  />
                </div>
              </div>
              
              <div className="rounded-xl overflow-hidden shadow-md bg-neutral-50">
                <div className="p-1 text-center">
                  <h4 className="text-sm font-semibold text-primary">Fox Rehabilitation</h4>
                  <img 
                    src="/assets/image_1747657303916.png" 
                    alt="Wildlife rehabilitation - fox" 
                    className="h-32 object-cover mx-auto"
                  />
                </div>
              </div>
              
              <div className="rounded-xl overflow-hidden shadow-md bg-neutral-50">
                <div className="p-1 text-center">
                  <h4 className="text-sm font-semibold text-primary">Bird Rehabilitation</h4>
                  <img 
                    src="/assets/image_1747657276539.png" 
                    alt="Wildlife rehabilitation - birds" 
                    className="h-32 object-cover mx-auto"
                  />
                </div>
              </div>
            </div>
            
            <div className="mt-6 bg-neutral-100 rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Download Resources</h3>
              <ul className="space-y-3">
                <li>
                  <a href="/resources/wildlife-first-aid-guide.html" target="_blank" rel="noopener noreferrer" className="flex items-center p-3 bg-white rounded-lg hover:bg-neutral-200 transition duration-300">
                    <i className="fas fa-file-alt text-green-600 mr-3 text-xl"></i>
                    <span>Wildlife First Aid Guide</span>
                  </a>
                </li>
                <li>
                  <a href="/resources/garden-wildlife-tips.html" target="_blank" rel="noopener noreferrer" className="flex items-center p-3 bg-white rounded-lg hover:bg-neutral-200 transition duration-300">
                    <i className="fas fa-file-alt text-green-600 mr-3 text-xl"></i>
                    <span>Garden Wildlife Tips</span>
                  </a>
                </li>
                <li>
                  <a href="/resources/british-wildlife-guide.html" target="_blank" rel="noopener noreferrer" className="flex items-center p-3 bg-white rounded-lg hover:bg-neutral-200 transition duration-300">
                    <i className="fas fa-file-alt text-green-600 mr-3 text-xl"></i>
                    <span>British Wildlife Guide</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WildlifeRescueSection;
