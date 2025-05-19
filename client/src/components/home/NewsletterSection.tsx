import EmailSubscribe from "@/components/shared/EmailSubscribe";

const NewsletterSection = () => {
  return (
    <section className="py-16 bg-neutral-100">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-primary mb-4 font-heading">Join Our Mailing List</h2>
              <p className="text-neutral-700 mb-6">
                Subscribe to receive updates on wildlife rescues, success stories, and ways you can help protect local wildlife.
              </p>
              <div className="bg-primary/5 rounded-lg">
                <EmailSubscribe 
                  title=""
                  description=""
                  buttonText="Subscribe Now"
                  includeName={true}
                />
              </div>
            </div>
            <div 
              className="md:w-1/2 h-64 md:h-auto bg-cover bg-center" 
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1578003466049-5afeb6215446?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800')` }}
            >
              <div className="h-full w-full bg-primary/20 flex items-center justify-center">
                <div className="p-8 text-white text-center">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 shadow-lg">
                    <h3 className="text-xl font-bold mb-2">Stay Connected</h3>
                    <p className="text-white/90">
                      Be the first to know about wildlife emergencies and success stories in your area.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;