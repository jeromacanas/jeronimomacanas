
import React from 'react';
import { Headphones, Music2 } from 'lucide-react';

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
              
              <div className="mb-8 rounded-xl overflow-hidden">
                <iframe width="100%" height="520" scrolling="no" frameBorder="no" src="https://www.reverbnation.com/widget_code/html_widget/Album_28198?widget_id=55&pwc[included_songs]=1&context_type=album" className="w-full" title="Jerónimo's Music"></iframe>
              </div>
            </div>
            
            <div className="md:w-1/2 mt-12 md:mt-0 grid grid-cols-2 gap-4">
              <div className="aspect-square rounded-xl overflow-hidden">
                <img 
                  src="https://zcbqmfjjulcdeimtjblk.supabase.co/storage/v1/object/public/jeropics//Jeromusic1.jpg" 
                  alt="Jerónimo performing music" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-xl overflow-hidden">
                <img 
                  src="https://zcbqmfjjulcdeimtjblk.supabase.co/storage/v1/object/public/jeropics//jeromusic2.jpg" 
                  alt="Jerónimo music performance" 
                  className="w-full h-full object-cover"
                />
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
