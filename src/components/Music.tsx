
import React from 'react';
import { Play, Headphones, Music2 } from 'lucide-react';

const MusicPlayer = () => {
  return (
    <div className="w-full bg-muted rounded-xl p-1">
      <div className="flex items-center space-x-4 p-4">
        <button className="w-12 h-12 rounded-full bg-accent flex items-center justify-center hover:bg-accent/90 transition-colors">
          <Play size={20} fill="black" className="ml-1" />
        </button>
        <div className="flex-1">
          <div className="h-2 bg-background rounded-full overflow-hidden">
            <div className="h-full bg-accent w-[60%] rounded-full"></div>
          </div>
          <div className="flex justify-between mt-2 text-xs text-foreground/60">
            <span>2:14</span>
            <span>3:45</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Music = () => {
  return (
    <section id="music" className="py-24 bg-gradient-to-b from-background/95 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 font-heading">
                <span className="text-gradient">🎵 Music is My</span> <span className="text-foreground">Second Language</span>
              </h2>
              
              <p className="text-lg text-foreground/80 mb-8">
                Beyond startups and strategy, music has always been a core part of who I am. 
                From composing and performing live, to studio sessions and collaborations — 
                music fuels my creativity and grounds me in the human experience.
              </p>
              
              <div className="space-y-4 mb-8">
                <MusicPlayer />
              </div>
              
              <a href="#" className="button-primary flex items-center justify-center gap-2 md:w-max">
                <Headphones size={18} />
                Listen to Full Portfolio
              </a>
            </div>
            
            <div className="md:w-1/2 mt-12 md:mt-0 grid grid-cols-2 gap-4">
              <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center p-6 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1618160702438-9b02ab6515c9" 
                  alt="Music performance" 
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="aspect-square rounded-xl bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center p-6">
                <Headphones size={48} className="text-accent" />
              </div>
              <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center col-span-2">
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
