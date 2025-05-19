import { Link } from "wouter";
import EmailSubscribe from "@/components/shared/EmailSubscribe";

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          <div className="md:col-span-3">
            <h3 className="text-xl font-bold mb-4 font-heading">The Wildlife Alliance</h3>
            <p className="mb-4 text-white/80">
              Rescuing, rehabilitating, and releasing British wildlife in Hull and East Yorkshire.
            </p>
            <p className="text-white/80">
              Registered Charity No. 123456
            </p>
          </div>
          
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4 font-heading">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-white/80 hover:text-white transition duration-300">Home</a></li>
              <li><a href="#about" className="text-white/80 hover:text-white transition duration-300">About Us</a></li>
              <li><a href="#rescue" className="text-white/80 hover:text-white transition duration-300">Wildlife Rescue</a></li>
              <li><a href="#success-stories" className="text-white/80 hover:text-white transition duration-300">Success Stories</a></li>
              <li><a href="#gallery" className="text-white/80 hover:text-white transition duration-300">Gallery</a></li>
              <li><a href="#contact" className="text-white/80 hover:text-white transition duration-300">Contact</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4 font-heading">Support Us</h3>
            <ul className="space-y-2">
              <li><Link href="/donate" className="text-white/80 hover:text-white transition duration-300">Make a Donation</Link></li>
              <li><Link href="/volunteer" className="text-white/80 hover:text-white transition duration-300">Volunteer</Link></li>
              <li><Link href="/corporate" className="text-white/80 hover:text-white transition duration-300">Corporate Partnership</Link></li>
              <li><Link href="/legacy" className="text-white/80 hover:text-white transition duration-300">Legacy Giving</Link></li>
              <li><Link href="/fundraise" className="text-white/80 hover:text-white transition duration-300">Fundraise for Us</Link></li>
            </ul>
          </div>
          
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4 font-heading">Emergency</h3>
            <p className="text-white/80 mb-2">Wildlife Emergency Hotline:</p>
            <a href="tel:+441482765361" className="text-white font-bold text-xl hover:underline mb-4 block">01482 765361</a>
            <p className="text-white/80 mb-4">
              Available <span className="text-red-400 font-semibold">24/7</span> for wildlife emergencies in Hull and East Yorkshire.
            </p>
            <Link href="/donate" className="bg-accent hover:bg-yellow-600 text-white py-2 px-6 rounded-full font-semibold transition duration-300 inline-block">
              Support Our Work
            </Link>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xl font-bold mb-4 font-heading">Newsletter</h3>
            <div className="bg-white/10 rounded-lg p-4">
              <EmailSubscribe 
                title=""
                description="Stay updated with our rescue stories, wildlife tips, and upcoming events."
                buttonText="Subscribe"
                className="bg-transparent p-0"
              />
            </div>
          </div>
        </div>
        
        <hr className="border-white/20 mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/60 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} The Wildlife Alliance - Hull & East Yorkshire. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-white/60 hover:text-white text-sm transition duration-300">Privacy Policy</a>
            <a href="#" className="text-white/60 hover:text-white text-sm transition duration-300">Terms of Use</a>
            <a href="#" className="text-white/60 hover:text-white text-sm transition duration-300">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
