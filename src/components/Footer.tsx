
import React from 'react';
import { Linkedin, Instagram, Twitter, Youtube, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background py-12 border-t border-border/20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0">
            <a href="#" className="text-2xl font-bold text-foreground">
              <span className="text-accent">J</span>erónimo
            </a>
            <p className="text-foreground/60 mt-2">© 2025 Jerónimo Macanás — Powered by AI & Coffee ☕</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <div className="flex space-x-6 mb-6">
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                <Youtube size={24} />
              </a>
            </div>
            
            <button 
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-muted/30 flex items-center justify-center hover:bg-primary/20 transition-colors"
            >
              <ArrowUp size={20} className="text-foreground/80" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
