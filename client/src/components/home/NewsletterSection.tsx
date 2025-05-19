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
            <div className="md:w-1/2 h-64 md:h-auto flex items-center justify-center p-6 bg-primary/5">
              <img 
                src="/assets/image_1747657445089.png" 
                alt="Wildlife newsletter" 
                className="max-w-full max-h-full object-contain rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;