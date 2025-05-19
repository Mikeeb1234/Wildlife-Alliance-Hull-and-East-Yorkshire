const SupportSection = () => {
  return (
    <section id="support" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Support Our Work</h2>
          <p className="max-w-3xl mx-auto text-lg text-neutral-700">
            Your support helps us continue our vital work rescuing and rehabilitating wildlife in Hull and East Yorkshire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Donate Card */}
          <div className="bg-neutral-100 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <div className="h-3 bg-accent"></div>
            <div className="p-6">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-heart text-accent text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary text-center font-heading">Make a Donation</h3>
              <p className="text-neutral-700 mb-6 text-center">
                Your financial contribution helps us provide food, medicine, and care for injured and orphaned wildlife.
              </p>
              <div className="flex flex-wrap gap-2 justify-center mb-6">
                <button className="py-2 px-4 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition duration-300">£10</button>
                <button className="py-2 px-4 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition duration-300">£25</button>
                <button className="py-2 px-4 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition duration-300">£50</button>
                <button className="py-2 px-4 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition duration-300">Other</button>
              </div>
              <a href="/donate" className="block w-full bg-accent hover:bg-yellow-600 text-white text-center py-3 rounded-full font-semibold transition duration-300">
                Donate Now
              </a>
            </div>
          </div>

          {/* Volunteer Card */}
          <div className="bg-neutral-100 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <div className="h-3 bg-secondary"></div>
            <div className="p-6">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-hands-helping text-secondary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary text-center font-heading">Volunteer With Us</h3>
              <p className="text-neutral-700 mb-6 text-center">
                We always need dedicated volunteers to help with animal care, rescues, transport, and administration.
              </p>
              <ul className="mb-6 space-y-2">
                <li className="flex items-start">
                  <i className="fas fa-check text-secondary mt-1 mr-2"></i>
                  <span className="text-neutral-700">Animal care assistants</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-secondary mt-1 mr-2"></i>
                  <span className="text-neutral-700">Rescue team members</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-secondary mt-1 mr-2"></i>
                  <span className="text-neutral-700">Fundraising volunteers</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-secondary mt-1 mr-2"></i>
                  <span className="text-neutral-700">Administrative support</span>
                </li>
              </ul>
              <a href="/volunteer" className="block w-full bg-secondary hover:bg-secondary/90 text-white text-center py-3 rounded-full font-semibold transition duration-300">
                Apply to Volunteer
              </a>
            </div>
          </div>

          {/* Other Ways Card */}
          <div className="bg-neutral-100 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            <div className="h-3 bg-primary"></div>
            <div className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-hand-holding-heart text-primary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary text-center font-heading">Other Ways to Help</h3>
              <p className="text-neutral-700 mb-6 text-center">
                There are many ways you can support our wildlife rescue and rehabilitation efforts.
              </p>
              <ul className="mb-6 space-y-3">
                <li>
                  <a href="/shop" className="flex items-center p-3 bg-white rounded-lg hover:bg-neutral-200 transition duration-300">
                    <i className="fas fa-store text-primary mr-3"></i>
                    <span>Shop our online store</span>
                  </a>
                </li>
                <li>
                  <a href="/donate-supplies" className="flex items-center p-3 bg-white rounded-lg hover:bg-neutral-200 transition duration-300">
                    <i className="fas fa-gift text-primary mr-3"></i>
                    <span>Donate supplies</span>
                  </a>
                </li>
                <li>
                  <a href="/events" className="flex items-center p-3 bg-white rounded-lg hover:bg-neutral-200 transition duration-300">
                    <i className="fas fa-calendar-alt text-primary mr-3"></i>
                    <span>Attend our events</span>
                  </a>
                </li>
                <li>
                  <a href="https://facebook.com/TheWildlifeAlliance" target="_blank" rel="noopener noreferrer" className="flex items-center p-3 bg-white rounded-lg hover:bg-neutral-200 transition duration-300">
                    <i className="fas fa-share-alt text-primary mr-3"></i>
                    <span>Share on social media</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-primary/5 rounded-xl p-8 border border-primary/20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-primary font-heading">Become a Regular Supporter</h3>
              <p className="text-neutral-700 mb-4">
                By setting up a monthly donation, you provide us with reliable income that helps us plan our rescue and rehabilitation work more effectively.
              </p>
              <ul className="mb-6 space-y-3">
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-primary mt-1 mr-2"></i>
                  <span className="text-neutral-700">Support our ongoing operations</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-primary mt-1 mr-2"></i>
                  <span className="text-neutral-700">Help us purchase essential equipment</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-primary mt-1 mr-2"></i>
                  <span className="text-neutral-700">Fund medication for injured wildlife</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-primary mt-1 mr-2"></i>
                  <span className="text-neutral-700">Receive our quarterly newsletter</span>
                </li>
              </ul>
              <a href="/donate?plan=monthly" className="inline-block bg-primary hover:bg-primary/90 text-white py-3 px-8 rounded-full font-semibold transition duration-300">
                Become a Monthly Supporter
              </a>
            </div>
            
            <div className="rounded-xl overflow-hidden shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Wildlife volunteers team" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;
