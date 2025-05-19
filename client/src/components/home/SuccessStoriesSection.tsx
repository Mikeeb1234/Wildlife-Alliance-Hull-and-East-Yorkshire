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
              src="https://images.unsplash.com/photo-1591378603223-e15b45a81640?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500" 
              alt="Rescued fox" 
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mb-4">Released</span>
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Rusty the Fox</h3>
              <p className="text-neutral-700 mb-4">
                Rusty was found with a leg injury after being hit by a car. After six weeks of treatment and rehabilitation, we were able to release him back into the wild in a safe location.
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
              src="https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500" 
              alt="Rescued owl" 
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mb-4">Released</span>
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Olivia the Barn Owl</h3>
              <p className="text-neutral-700 mb-4">
                Olivia was found malnourished and unable to fly. After expert care and feeding, she regained her strength and was successfully released back into her natural habitat.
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
              src="https://images.unsplash.com/photo-1539278736775-bb4266063e96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500" 
              alt="Rescued hedgehog" 
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mb-4">Released</span>
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Harry the Hedgehog</h3>
              <p className="text-neutral-700 mb-4">
                Harry was found underweight before hibernation. After our winter rescue program, he gained enough weight to survive and was released in spring.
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
