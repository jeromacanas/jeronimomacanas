
import React from 'react';
import { ArrowRight, Music, Code, Briefcase } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const Hero = () => {
  return (
    <section className="hero-gradient min-h-screen flex flex-col justify-center relative overflow-hidden pt-16">
      {/* Abstract shapes in background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/20 blur-3xl animate-float"></div>
        <div className="absolute bottom-1/3 right-1/3 w-80 h-80 rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Avatar */}
          <div className="flex justify-center mb-8">
            <Avatar className="h-32 w-32 border-4 border-primary animate-fade-in shadow-lg">
              <AvatarImage src="https://zcbqmfjjulcdeimtjblk.supabase.co/storage/v1/object/public/jeropics//Jero_Main.JPG" alt="Jerónimo Macanás" />
              <AvatarFallback className="text-3xl">JM</AvatarFallback>
            </Avatar>
          </div>
          
          <div className="flex justify-center space-x-6 mb-8">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <Briefcase size={32} className="text-primary" />
            </div>
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <Code size={32} className="text-secondary" />
            </div>
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <Music size={32} className="text-accent" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in font-heading">
            <span className="text-gradient">Business, Technology, Creativity…</span> and Music
          </h1>
          
          <p className="text-xl md:text-2xl mb-10 text-foreground/80 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            CEO, CTO & Musician. I build AI-powered companies, design products that solve real problems, 
            and compose music that speaks to the soul.
          </p>
          
          <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <p className="text-lg md:text-xl mb-12 text-foreground/70 text-balance max-w-2xl mx-auto">
              Between strategy and emotion, between Madrid and the world, between code and chords.
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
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
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-foreground/70 hover:text-primary">
          <ArrowRight size={24} className="rotate-90" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
