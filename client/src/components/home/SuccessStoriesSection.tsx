const SuccessStoriesSection = () => {
  return (
    <section id="success-stories" className="py-16 bg-neutral-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Success Stories</h2>
          <p className="max-w-3xl mx-auto text-lg text-neutral-700">
            Every animal has a story. Here are some of our successful rescues, rehabilitations, and releases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Success Story 1 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <img 
              src="https://pixabay.com/get/gd95d4b6ed14a9eeb493dfa28eae09a90b7ec4647f0dc661c97f8dbd6f91c42abddebff0d06f2c63c76e0dbe2f06e64fc_1280.jpg" 
              alt="Rescued hedgehog" 
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mb-4">Released</span>
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Hoglet Rescue Success</h3>
              <p className="text-neutral-700 mb-4">
                This tiny orphaned hoglet was found alone in a garden in Cottingham. After 8 weeks of specialized care in our wildlife hospital, it reached a healthy weight and was successfully released back into a safe garden habitat.
              </p>
              <a href="#" className="text-primary hover:text-secondary font-medium transition duration-300 flex items-center">
                Read full story
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Success Story 2 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <img 
              src="https://pixabay.com/get/g97eb908ecba1347845fd17d70d2bc3a2f3d8a3c42d3ea5e5d7ea73d22c03f68a1ac01ccd88cb62b00b19e8e5711c6a96_1280.jpg" 
              alt="Rescued tawny owl" 
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mb-4">Released</span>
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Tawny Owl Recovery</h3>
              <p className="text-neutral-700 mb-4">
                This beautiful tawny owl was rescued after being found injured by the roadside near Hessle. After treatment for a wing injury and concussion, we were thrilled to release him back to the wild in the same area where he was found.
              </p>
              <a href="#" className="text-primary hover:text-secondary font-medium transition duration-300 flex items-center">
                Read full story
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Success Story 3 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <img 
              src="https://pixabay.com/get/gde4e5af7c6fc0cc723a2efbbf6a0e9f0a4bbfed7b4a1ecdbd2d33abe1e2f42fa4c60c3c5fe25b58b6e6eb13c8ae4a6de_1280.jpg" 
              alt="Rescued fox cub" 
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mb-4">Released</span>
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Fox Cub Family Reunion</h3>
              <p className="text-neutral-700 mb-4">
                These three fox cubs were found abandoned in Beverley after their mother was sadly killed. After six weeks of specialist care, they were strong enough to be released together into a carefully selected wild habitat in East Yorkshire.
              </p>
              <a href="#" className="text-primary hover:text-secondary font-medium transition duration-300 flex items-center">
                Read full story
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a href="#" className="bg-primary hover:bg-primary/90 text-white py-3 px-8 rounded-full font-semibold transition duration-300 inline-block">
            View More Success Stories
          </a>
        </div>
      </div>
    </section>
  );
};

export default SuccessStoriesSection;
