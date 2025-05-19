const AboutSection = () => {
  return (
    <section id="about" className="py-16 bg-neutral-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary font-heading">About The Wildlife Alliance</h2>
            <p className="text-lg text-neutral-700 mb-4">
              Founded in 2010, The Wildlife Alliance is a registered charity dedicated to the protection and conservation of British wildlife in Hull and East Yorkshire. Our team consists of passionate volunteers and wildlife experts committed to making a difference.
            </p>
            <p className="text-lg text-neutral-700 mb-6">
              Every year, we rescue hundreds of animals including hedgehogs, foxes, birds of prey, and many other species. We operate a wildlife hospital where injured and orphaned animals receive the care they need before being released back into the wild.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm">
                <span className="text-3xl font-bold text-primary mb-2">500+</span>
                <span className="text-neutral-700 text-center">Animals rescued yearly</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm">
                <span className="text-3xl font-bold text-primary mb-2">30+</span>
                <span className="text-neutral-700 text-center">Dedicated volunteers</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm">
                <span className="text-3xl font-bold text-primary mb-2">24/7</span>
                <span className="text-neutral-700 text-center">Emergency response</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm">
                <span className="text-3xl font-bold text-primary mb-2">13</span>
                <span className="text-neutral-700 text-center">Years of service</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <img 
              src="https://images.unsplash.com/photo-1484557985045-edf25e08da73?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1280&h=800" 
              alt="Fox in natural habitat - Wildlife Alliance" 
              className="w-full h-auto rounded-xl shadow-md"
            />
            <img 
              src="https://images.unsplash.com/photo-1526423474733-3c94c73e2e50?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1280&h=800" 
              alt="Hedgehog being rehabilitated - Wildlife Alliance" 
              className="w-full h-auto rounded-xl shadow-md"
            />
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-6 text-primary font-heading">Meet Our Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Team Member 1 */}
            <div className="bg-white rounded-xl shadow-sm p-6 text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200" 
                  alt="Sarah Johnson" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-lg font-semibold text-primary">Sarah Johnson</h4>
              <p className="text-neutral-600 mb-2">Founder & Director</p>
              <p className="text-sm text-neutral-700">Wildlife rehabilitator with over 15 years of experience.</p>
            </div>
            
            {/* Team Member 2 */}
            <div className="bg-white rounded-xl shadow-sm p-6 text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200" 
                  alt="Dr. Mark Thompson" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-lg font-semibold text-primary">Dr. Mark Thompson</h4>
              <p className="text-neutral-600 mb-2">Wildlife Veterinarian</p>
              <p className="text-sm text-neutral-700">Specializing in British wildlife medicine and rehabilitation.</p>
            </div>
            
            {/* Team Member 3 */}
            <div className="bg-white rounded-xl shadow-sm p-6 text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200" 
                  alt="Emma Wilson" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-lg font-semibold text-primary">Emma Wilson</h4>
              <p className="text-neutral-600 mb-2">Rescue Coordinator</p>
              <p className="text-sm text-neutral-700">Manages our rescue teams and emergency response.</p>
            </div>
            
            {/* Team Member 4 */}
            <div className="bg-white rounded-xl shadow-sm p-6 text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                <img 
                  src="https://pixabay.com/get/ga5ab97eb8da565c3b46a2108d7b09b4ceb6baa3f1d500e06a64b13efcf8c138d8ddb6d76d8a7955ee55495120ddbf005647691327478fcc57aca27313a259ad3_1280.jpg" 
                  alt="Robert Davies" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-lg font-semibold text-primary">Robert Davies</h4>
              <p className="text-neutral-600 mb-2">Education Officer</p>
              <p className="text-sm text-neutral-700">Leads our community education and outreach programs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
