import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={`sticky top-0 z-50 bg-white ${isScrolled ? 'shadow-md' : ''}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary font-heading">The Wildlife Alliance</span>
          </Link>

          {/* Emergency Call Button - Always visible on mobile */}
          <a href="tel:+441482765361" className="md:hidden bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-full text-sm font-semibold transition duration-300">
            <i className="fas fa-phone-alt mr-1"></i> Emergency
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#home" className="text-neutral-700 hover:text-primary font-medium transition duration-300">Home</a>
            <a href="#about" className="text-neutral-700 hover:text-primary font-medium transition duration-300">About Us</a>
            <a href="#rescue" className="text-neutral-700 hover:text-primary font-medium transition duration-300">Wildlife Rescue</a>
            <a href="#success-stories" className="text-neutral-700 hover:text-primary font-medium transition duration-300">Success Stories</a>
            <a href="#gallery" className="text-neutral-700 hover:text-primary font-medium transition duration-300">Gallery</a>
            <a href="#trivia-quiz" className="text-primary bg-green-100 hover:bg-green-200 py-2 px-4 rounded-full font-medium transition duration-300">Animal Trivia Quiz</a>
            <a href="#contact" className="text-neutral-700 hover:text-primary font-medium transition duration-300">Contact</a>
            <a href="tel:+441482765361" className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-full text-sm font-semibold transition duration-300">
              <i className="fas fa-phone-alt mr-1"></i> Emergency Rescue
            </a>
            <Link href="/donate" className="bg-accent hover:bg-yellow-600 text-white py-2 px-6 rounded-full font-semibold transition duration-300">Donate</Link>
          </nav>

          {/* Mobile menu button */}
          <button 
            className="md:hidden text-neutral-700 focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle mobile menu"
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden pb-4 ${isMenuOpen ? '' : 'hidden'}`}>
          <nav className="flex flex-col space-y-3">
            <a href="#home" className="text-neutral-700 hover:text-primary font-medium py-2 transition duration-300" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#about" className="text-neutral-700 hover:text-primary font-medium py-2 transition duration-300" onClick={() => setIsMenuOpen(false)}>About Us</a>
            <a href="#rescue" className="text-neutral-700 hover:text-primary font-medium py-2 transition duration-300" onClick={() => setIsMenuOpen(false)}>Wildlife Rescue</a>
            <a href="#success-stories" className="text-neutral-700 hover:text-primary font-medium py-2 transition duration-300" onClick={() => setIsMenuOpen(false)}>Success Stories</a>
            <a href="#gallery" className="text-neutral-700 hover:text-primary font-medium py-2 transition duration-300" onClick={() => setIsMenuOpen(false)}>Gallery</a>
            <a href="#trivia-quiz" className="text-primary bg-green-100 hover:bg-green-200 py-2 px-4 rounded-full font-medium transition duration-300 text-center" onClick={() => setIsMenuOpen(false)}>Animal Trivia Quiz</a>
            <a href="#contact" className="text-neutral-700 hover:text-primary font-medium py-2 transition duration-300" onClick={() => setIsMenuOpen(false)}>Contact</a>
            <Link href="/donate" className="bg-accent hover:bg-yellow-600 text-white py-2 px-4 rounded-full font-semibold text-center transition duration-300 mt-2" onClick={() => setIsMenuOpen(false)}>Donate</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
