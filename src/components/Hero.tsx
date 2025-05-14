
import React from 'react';
import { ArrowRight, Music, Code, Briefcase } from 'lucide-react';
import { AspectRatio } from '@/components/ui/aspect-ratio';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden pt-16">
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Image Side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <AspectRatio ratio={4/3} className="bg-muted">
                <img 
                  src="https://zcbqmfjjulcdeimtjblk.supabase.co/storage/v1/object/public/jeropics//Jero_Google.JPG" 
                  alt="Jerónimo Macanás" 
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-background/80 to-transparent"></div>
              </AspectRatio>
            </div>
            
            {/* Abstract shapes for visual interest */}
            <div className="absolute -bottom-10 -left-10 w-64 h-64 rounded-full bg-primary/20 blur-3xl animate-float opacity-70"></div>
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-accent/20 blur-3xl animate-float opacity-70" style={{ animationDelay: '2s' }}></div>
          </div>
          
          {/* Content Side */}
          <div className="order-1 lg:order-2 text-left lg:text-left">
            <div className="flex justify-start space-x-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <Briefcase size={24} className="text-primary" />
              </div>
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <Code size={24} className="text-secondary" />
              </div>
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
                <Music size={24} className="text-accent" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in font-heading">
              <span className="text-gradient">Business, Technology, Creativity…</span> and Music
            </h1>
            
            <p className="text-xl mb-8 text-foreground/80 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              CEO, CTO & Musician. I build AI-powered companies, design products that solve real problems, 
              and compose music that speaks to the soul.
            </p>
            
            <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <p className="text-lg mb-10 text-foreground/70 text-balance">
                Between strategy and emotion, between Madrid and the world, between code and chords.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-start gap-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <a href="#projects" className="button-primary flex items-center justify-center gap-2">
                Explore My Work
                <ArrowRight size={18} />
              </a>
              <a href="#music" className="button-secondary flex items-center justify-center gap-2">
                Listen to My Music
                <Music size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-foreground/70 hover:text-primary">
          <ArrowRight size={24} className="rotate-90" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
