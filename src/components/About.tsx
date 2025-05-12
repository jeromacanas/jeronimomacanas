
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-background to-background/95">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col-reverse md:flex-row gap-8 mb-12 items-center">
            <div className="md:w-2/3">
              <h2 className="text-3xl md:text-5xl font-bold mb-8 font-heading">
                <span className="text-gradient">A Mind for Business.</span> <span className="text-foreground">A Heart for Ideas.</span>
              </h2>
              
              <div className="space-y-6 text-lg text-foreground/80">
                <p>
                  I'm Jerónimo Macanás — CEO, Co-founder, and Chief AI Officer at JUMP AI Technologies. 
                  A digital entrepreneur with over 20 years of experience, I've helped launch and grow 
                  tech-driven ventures from Silicon Valley to Madrid.
                </p>
                
                <p>
                  I've led companies with strong technological DNA and an unwavering focus on innovation. 
                  My background includes executive education at MIT and Stanford, and a lifelong obsession 
                  with using technology to create meaningful impact.
                </p>
                
                <p>
                  My mission: To blend strategy, technology, and human insight into businesses that shape the future.
                </p>
              </div>
            </div>
            
            {/* Profile image */}
            <div className="md:w-1/3 mb-8 md:mb-0">
              <Card className="overflow-hidden border-4 border-muted/30 shadow-xl hover:shadow-2xl transition-all duration-500">
                <CardContent className="p-0">
                  <img 
                    src="https://zcbqmfjjulcdeimtjblk.supabase.co/storage/v1/object/public/jeropics//Jero_Main.JPG" 
                    alt="Jerónimo Macanás" 
                    className="w-full aspect-square object-cover"
                  />
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div className="pt-12 border-t border-border/30">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                <h3 className="text-2xl font-bold text-accent mb-2">Business</h3>
                <p className="text-foreground/70">20+ years of entrepreneurial experience building tech ventures</p>
              </div>
              
              <div className="p-6 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                <h3 className="text-2xl font-bold text-primary mb-2">Technology</h3>
                <p className="text-foreground/70">AI pioneer focused on practical applications that solve real problems</p>
              </div>
              
              <div className="p-6 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                <h3 className="text-2xl font-bold text-secondary mb-2">Creativity</h3>
                <p className="text-foreground/70">Musician and innovator who bridges the gap between art and technology</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
