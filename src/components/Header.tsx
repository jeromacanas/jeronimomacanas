
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/90 backdrop-blur-lg shadow-md py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-foreground">
          <span className="text-accent">J</span>erónimo <span className="text-accent">M</span>acanás
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 items-center">
          <a href="#about" className="text-foreground/80 hover:text-primary transition-colors duration-300">About</a>
          <a href="#projects" className="text-foreground/80 hover:text-primary transition-colors duration-300">Projects</a>
          <a href="#music" className="text-foreground/80 hover:text-primary transition-colors duration-300">Music</a>
          <a href="#contact" className="button-primary">Let's Connect</a>
        </nav>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-lg">
          <div className="container mx-auto py-4 flex flex-col space-y-4">
            <a 
              href="#about" 
              className="text-foreground/80 hover:text-primary px-4 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
            <a 
              href="#projects" 
              className="text-foreground/80 hover:text-primary px-4 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Projects
            </a>
            <a 
              href="#music" 
              className="text-foreground/80 hover:text-primary px-4 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Music
            </a>
            <a 
              href="#contact" 
              className="button-primary mx-4 text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Let's Connect
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
