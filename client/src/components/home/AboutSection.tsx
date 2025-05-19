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
      </div>
    </section>
  );
};

export default AboutSection;
