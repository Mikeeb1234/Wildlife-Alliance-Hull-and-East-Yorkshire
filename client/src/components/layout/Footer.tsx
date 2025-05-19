import { Link } from "wouter";

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4 font-heading">The Wildlife Alliance</h3>
            <p className="mb-4 text-white/80">
              Rescuing, rehabilitating, and releasing British wildlife in Hull and East Yorkshire.
            </p>
            <p className="text-white/80">
              Registered Charity No. 123456
            </p>
          </div>
          
          <div>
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
          
          <div>
            <h3 className="text-xl font-bold mb-4 font-heading">Support Us</h3>
            <ul className="space-y-2">
              <li><a href="#support" className="text-white/80 hover:text-white transition duration-300">Make a Donation</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition duration-300">Volunteer</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition duration-300">Corporate Partnership</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition duration-300">Legacy Giving</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition duration-300">Fundraise for Us</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4 font-heading">Emergency</h3>
            <p className="text-white/80 mb-2">Wildlife Emergency Hotline:</p>
            <a href="tel:+441234567890" className="text-white font-bold text-xl hover:underline mb-4 block">01234 567890</a>
            <p className="text-white/80 mb-4">
              Available 24/7 for wildlife emergencies in Hull and East Yorkshire.
            </p>
            <a href="#support" className="bg-accent hover:bg-yellow-600 text-white py-2 px-6 rounded-full font-semibold transition duration-300 inline-block">
              Support Our Work
            </a>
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
