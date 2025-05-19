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
              src="/assets/image_1747657237752.png" 
              alt="Rescued fox" 
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mb-4">Released</span>
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Fox Rescue Success</h3>
              <p className="text-neutral-700">
                This young fox was found injured in a garden in Cottingham. After 4 weeks of specialized care in our wildlife hospital, it made a full recovery and was successfully released back into a safe habitat near where it was found.
              </p>
            </div>
          </div>

          {/* Success Story 2 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <img 
              src="/assets/image_1747657255912.png" 
              alt="Rescued bird" 
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mb-4">Released</span>
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Songbird Recovery</h3>
              <p className="text-neutral-700">
                This beautiful bird was rescued after being found injured by a cat near Hessle. After treatment and rehabilitation, we were thrilled to release it back to the wild in the same area where it was found, now fully recovered.
              </p>
            </div>
          </div>

          {/* Success Story 3 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <img 
              src="/assets/image_1747657368246.png" 
              alt="Rescued fox in recovery" 
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mb-4">Released</span>
              <h3 className="text-xl font-bold mb-3 text-primary font-heading">Fox Recovery Success</h3>
              <p className="text-neutral-700">
                This adult fox was found injured in Beverley after being hit by a car. After six weeks of specialist care and recovery time, it was strong enough to be released back into a carefully selected wild habitat in East Yorkshire.
              </p>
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
