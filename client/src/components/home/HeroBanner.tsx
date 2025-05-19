import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const HeroBanner = () => {
  return (
    <section id="home" className="relative">
      {/* Hero image with overlay */}
      <div 
        className="relative h-[65vh] bg-cover bg-center" 
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1504006833117-8886a355efbf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-black/50"></div>
        
        <div className="container mx-auto px-4 h-full flex flex-col items-center justify-center relative z-10">
          <div className="mb-4 flex flex-col items-center">
            <img 
              src="/assets/logo.png" 
              alt="The Wildlife Alliance - Hull & East Yorkshire" 
              className="w-80 h-auto mb-3"
            />
          </div>
          <div className="max-w-3xl text-white text-center mt-4 mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight mb-4 font-heading">
              Helping Wildlife in Hull & East Yorkshire
            </h1>
            <p className="text-base md:text-lg mb-3 text-white/90">
              Rescuing, rehabilitating, and releasing British wildlife in need since 2010
            </p>
            <p className="text-sm md:text-base mb-8 text-white/90 max-w-2xl mx-auto">
              Here at The Wildlife Alliance, we are committed to helping animals of all shapes and sizes find their way in the world! With your help, we can endeavour to give animals a second chance when they find themselves in a pickle!
            </p>
          </div>
        </div>
      </div>

      {/* Emergency contact banner */}
      <div className="bg-red-600 py-4 text-white text-center">
        <div className="container mx-auto px-4">
          <p className="font-medium text-lg">
            <i className="fas fa-exclamation-triangle mr-2"></i> 
            Wildlife emergency? Call our 24/7 rescue line: 
            <a href="tel:+441482765361" className="font-bold underline hover:no-underline ml-1">01482 765361</a>
          </p>
        </div>
      </div>
      
      {/* Action buttons below the emergency banner */}
      <div className="bg-primary/5 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate" className="bg-accent hover:bg-yellow-600 text-white py-3 px-8 rounded-full font-semibold text-lg text-center transition duration-300">
              Donate Now
            </Link>
            <a href="#rescue" className="bg-white border border-primary hover:bg-neutral-200 text-primary py-3 px-8 rounded-full font-semibold text-lg text-center transition duration-300">
              Wildlife Emergency
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
