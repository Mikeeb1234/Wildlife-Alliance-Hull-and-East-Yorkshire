const NewsSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Latest News</h2>
          <p className="max-w-3xl mx-auto text-lg text-neutral-700">
            Stay updated with our latest rescue stories, events, and wildlife information.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* News Item 1 */}
          <div className="bg-neutral-100 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <img 
              src="https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500" 
              alt="Wildlife release event" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center mb-4">
                <span className="text-sm text-neutral-500">June 15, 2023</span>
                <span className="mx-2 text-neutral-300">|</span>
                <span className="text-sm text-primary">News</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Summer Wildlife Release Event</h3>
              <p className="text-neutral-700 mb-4">
                Join us for our summer wildlife release event where we'll be releasing rehabilitated wildlife back into their natural habitats.
              </p>
              <a href="#" className="text-primary hover:text-secondary font-medium transition duration-300 flex items-center">
                Read more
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* News Item 2 */}
          <div className="bg-neutral-100 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <img 
              src="https://images.unsplash.com/photo-1573497491207-618cc224f243?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500" 
              alt="Volunteer training session" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center mb-4">
                <span className="text-sm text-neutral-500">June 10, 2023</span>
                <span className="mx-2 text-neutral-300">|</span>
                <span className="text-sm text-primary">Events</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">New Volunteer Training</h3>
              <p className="text-neutral-700 mb-4">
                We're hosting a training session for new volunteers interested in wildlife rescue and rehabilitation. Learn essential skills to help local wildlife.
              </p>
              <a href="#" className="text-primary hover:text-secondary font-medium transition duration-300 flex items-center">
                Read more
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* News Item 3 */}
          <div className="bg-neutral-100 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <img 
              src="https://images.unsplash.com/photo-1503155776815-3305d1deab9c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500" 
              alt="Hedgehog awareness" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center mb-4">
                <span className="text-sm text-neutral-500">June 5, 2023</span>
                <span className="mx-2 text-neutral-300">|</span>
                <span className="text-sm text-primary">Education</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Hedgehog Awareness Week</h3>
              <p className="text-neutral-700 mb-4">
                Learn about hedgehogs, their importance to our ecosystem, and how you can help protect these declining mammals in your garden.
              </p>
              <a href="#" className="text-primary hover:text-secondary font-medium transition duration-300 flex items-center">
                Read more
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a href="#" className="bg-primary hover:bg-primary/90 text-white py-3 px-8 rounded-full font-semibold transition duration-300 inline-block">
            View All News & Events
          </a>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
