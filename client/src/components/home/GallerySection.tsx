const GallerySection = () => {
  return (
    <section id="gallery" className="py-16 bg-neutral-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Photo Gallery</h2>
          <p className="max-w-3xl mx-auto text-lg text-neutral-700">
            A glimpse into our wildlife rescue and rehabilitation work.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Gallery Image 1 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src="https://pixabay.com/get/ge680e91b5e4e54ab95881ffd2d116ddb8d662b17aa4a7804ec9e48393a4863949b9a1e71a913f8704dd6b9f4f93ca7464c62852dc7fc784f79700e80055ab993_1280.jpg" 
              alt="Rescued fox being treated" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 2 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src="https://pixabay.com/get/gd2e61deb04461ea5eee12e202b539abd88c976e5a67d3645b4d87e6439367ae0627572521b5d0d88b67d923ce0abb17102f0e1ea0df67a38b18006e63e61cfa4_1280.jpg" 
              alt="Owl in rehabilitation" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 3 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src="https://pixabay.com/get/g08e95daf4abf8272173ce6843bac6be999428912648518fcd0e0453339fb584b20981936e58824dc787d893d516b28ac4e5cf606c26866090aa511d8b68da6a4_1280.jpg" 
              alt="Hedgehog receiving care" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 4 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src="https://pixabay.com/get/gd61e652050945ac7f374e6d8ce1ebb2569099d086e4854050818737e07d2ac10677cbd3cddade842c5208999b8c12d94a1a8b6247b4d423987a8b2e91f101332_1280.jpg" 
              alt="Volunteer with rescued bird" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 5 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1484406566174-9da000fda645?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=600" 
              alt="Deer being rehabilitated" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 6 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1535941339077-2dd1c7963098?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=600" 
              alt="Wildlife rescue team" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 7 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1507666664345-c49223375e33?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=600" 
              alt="Squirrel rehabilitation" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 8 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1531523668299-e20047c89111?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=600" 
              alt="Wildlife release" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
        </div>

        <div className="mt-12 text-center">
          <a href="#" className="bg-primary hover:bg-primary/90 text-white py-3 px-8 rounded-full font-semibold transition duration-300 inline-block">
            View Full Gallery
          </a>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
