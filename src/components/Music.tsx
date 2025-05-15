
import React, { useEffect, useRef } from 'react';
import { Headphones, Music2 } from 'lucide-react';
import { Button } from './ui/button';

const Music = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Animate elements when they come into view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
          entry.target.classList.remove('opacity-0');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll('.animate-on-scroll');
      elements.forEach((el, i) => {
        // Add staggered delay
        (el as HTMLElement).style.transitionDelay = `${i * 200}ms`;
        observer.observe(el);
      });
    }

    return () => {
      if (sectionRef.current) {
        const elements = sectionRef.current.querySelectorAll('.animate-on-scroll');
        elements.forEach(el => observer.unobserve(el));
      }
    };
  }, []);

  return (
    <section id="music" ref={sectionRef} className="py-24 bg-gradient-to-b from-background/95 to-background relative overflow-hidden">
      {/* Animated music notes background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute text-primary/5 animate-float"
            style={{
              fontSize: `${Math.random() * 40 + 20}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${5 + Math.random() * 10}s`,
              animationDelay: `${Math.random() * 5}s`
            }}
          >
            ♪
          </div>
        ))}
        {[...Array(15)].map((_, i) => (
          <div 
            key={i+'note'}
            className="absolute text-accent/5 animate-float"
            style={{
              fontSize: `${Math.random() * 30 + 20}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${6 + Math.random() * 8}s`,
              animationDelay: `${Math.random() * 5}s`
            }}
          >
            ♫
          </div>
        ))}
      </div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 font-heading opacity-0 animate-on-scroll">
                <span className="text-gradient">🎵 Music is My</span> <span className="text-foreground">Second Language</span>
              </h2>
              
              <p className="text-lg text-foreground/80 mb-8 opacity-0 animate-on-scroll">
                Beyond startups and strategy, music has always been a core part of who I am. 
                From composing and performing live, to studio sessions and collaborations — 
                music fuels my creativity and grounds me in the human experience.
              </p>
              
              <div className="mb-8 rounded-xl overflow-hidden shadow-lg transform transition-all duration-500 hover:shadow-xl opacity-0 animate-on-scroll">
                <div className="relative w-full">
                  <iframe width="100%" height="520" scrolling="no" frameBorder="no" src="https://www.reverbnation.com/widget_code/html_widget/Album_28198?widget_id=55&pwc[included_songs]=1&context_type=album" className="w-full" title="Jerónimo's Music"></iframe>
                  
                  {/* Enhanced Listen Button with better contrast */}
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                    <Button 
                      className="bg-black hover:bg-black/90 text-white font-bold py-3 px-6 rounded-full shadow-glow border border-primary flex items-center gap-2 text-base"
                      size="lg"
                    >
                      <Headphones size={20} className="text-primary" />
                      <span className="text-white">Listen to My Music</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="md:w-1/2 mt-12 md:mt-0 grid grid-cols-2 gap-4">
              <div className="aspect-square rounded-xl overflow-hidden opacity-0 animate-on-scroll transform transition-all duration-500 hover:scale-[1.03]">
                <img 
                  src="https://zcbqmfjjulcdeimtjblk.supabase.co/storage/v1/object/public/jeropics//Jeromusic1.jpg" 
                  alt="Jerónimo performing music" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-xl overflow-hidden opacity-0 animate-on-scroll transform transition-all duration-500 hover:scale-[1.03]">
                <img 
                  src="https://zcbqmfjjulcdeimtjblk.supabase.co/storage/v1/object/public/jeropics//jeromusic2.jpg" 
                  alt="Jerónimo music performance" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center col-span-2 opacity-0 animate-on-scroll transform transition-all duration-500 hover:scale-[1.02]">
                <p className="text-xl md:text-2xl font-heading text-center px-6">
                  "Music gives a soul to the universe, wings to the mind, flight to the imagination."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Music;
