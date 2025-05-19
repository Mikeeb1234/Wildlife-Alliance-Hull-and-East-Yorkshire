const MissionSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Our Mission</h2>
          <p className="max-w-3xl mx-auto text-lg text-neutral-700">
            We are dedicated to the rescue, rehabilitation and release of injured and orphaned wildlife in Hull and East Yorkshire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Mission Card 1 */}
          <div className="bg-neutral-100 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <img 
              src="https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500" 
              alt="Wildlife rescue operation" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Rescue</h3>
              <p className="text-neutral-700">
                Our trained volunteers respond to wildlife emergencies 24/7 throughout the Hull and East Yorkshire region to rescue animals in distress.
              </p>
            </div>
          </div>

          {/* Mission Card 2 */}
          <div className="bg-neutral-100 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <img 
              src="https://images.unsplash.com/photo-1544514446-096dce2baa59?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500" 
              alt="Deer rehabilitation - Wildlife Alliance" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Rehabilitation</h3>
              <p className="text-neutral-700">
                We provide expert care, treatment and rehabilitation for injured, sick and orphaned wild animals until they are ready to return to the wild.
              </p>
            </div>
          </div>

          {/* Mission Card 3 */}
          <div className="bg-neutral-100 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <img 
              src="https://images.unsplash.com/photo-1534278931827-8a259344abe7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500" 
              alt="Wildlife release" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Release</h3>
              <p className="text-neutral-700">
                Whenever possible, we release rehabilitated animals back into suitable habitats where they can thrive in their natural environment.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a href="#about" className="inline-flex items-center text-primary hover:text-secondary font-medium transition duration-300">
            Learn more about our work
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
