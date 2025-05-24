import React, { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Briefcase, Cpu, Palette } from 'lucide-react';

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Animate elements when they come into view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-slide-in');
          entry.target.classList.remove('opacity-0');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll('.animate-on-scroll');
      elements.forEach(el => observer.observe(el));
    }

    return () => {
      if (sectionRef.current) {
        const elements = sectionRef.current.querySelectorAll('.animate-on-scroll');
        elements.forEach(el => observer.unobserve(el));
      }
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-gradient-to-b from-background to-background/95 relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute -left-20 -bottom-10 w-80 h-80 rounded-full border border-primary/20"></div>
        <div className="absolute right-10 top-20 w-40 h-40 rounded-full border border-accent/20"></div>
        <div className="absolute left-1/4 bottom-1/3 w-60 h-60 rounded-full border border-secondary/20"></div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col-reverse md:flex-row gap-8 mb-12 items-center">
            <div className="md:w-2/3">
              <h2 className="text-3xl md:text-5xl font-bold mb-8 font-heading opacity-0 animate-on-scroll transition-all duration-700">
                <span className="text-gradient">A Mind for Business.</span> <span className="text-foreground">A Heart for Ideas.</span>
              </h2>
              
              <div className="space-y-6 text-lg text-foreground/80">
                <p className="opacity-0 animate-on-scroll transition-all duration-700" style={{ transitionDelay: '200ms' }}>
                  I'm Jerónimo Macanás — CEO, Co-founder, and Chief AI Officer at JUMP AI Technologies. 
                  A digital entrepreneur with over 20 years of experience, I've helped launch and grow 
                  tech-driven ventures from Silicon Valley to Madrid.
                </p>
                
                <p className="opacity-0 animate-on-scroll transition-all duration-700" style={{ transitionDelay: '400ms' }}>
                  I've led companies with strong technological DNA and an unwavering focus on innovation. 
                  My background includes executive education at MIT and Stanford, and a lifelong obsession 
                  with using technology to create meaningful impact.
                </p>
                
                <p className="opacity-0 animate-on-scroll transition-all duration-700" style={{ transitionDelay: '600ms' }}>
                  My mission: To blend strategy, technology, and human insight into businesses that shape the future.
                </p>
              </div>
            </div>
            
            {/* Profile image */}
            <div className="md:w-1/3 mb-8 md:mb-0">
              <Card className="overflow-hidden border-4 border-muted/30 shadow-xl hover:shadow-2xl transition-all duration-500 opacity-0 animate-on-scroll transform hover:scale-[1.03]">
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
              <div className="p-6 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-500 transform hover:scale-105 hover:rotate-1 hover:shadow-[0_0_30px_rgba(255,156,85,0.2)] opacity-0 animate-on-scroll" style={{ transitionDelay: '200ms' }}>
                <div className="flex justify-center mb-4">
                  <Briefcase size={32} className="text-accent transform transition-transform duration-300 hover:scale-110" />
                </div>
                <h3 className="text-2xl font-bold text-accent mb-2 transform transition-transform duration-300 hover:scale-110">Business</h3>
                <p className="text-foreground/70 transform transition-transform duration-300 hover:scale-105">20+ years of entrepreneurial experience building tech ventures</p>
              </div>
              
              <div className="p-6 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-500 transform hover:scale-105 hover:-rotate-1 hover:shadow-[0_0_30px_rgba(255,156,85,0.2)] opacity-0 animate-on-scroll" style={{ transitionDelay: '400ms' }}>
                <div className="flex justify-center mb-4">
                  <Cpu size={32} className="text-primary transform transition-transform duration-300 hover:scale-110" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2 transform transition-transform duration-300 hover:scale-110">Technology</h3>
                <p className="text-foreground/70 transform transition-transform duration-300 hover:scale-105">AI pioneer focused on practical applications that solve real problems</p>
              </div>
              
              <div className="p-6 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-500 transform hover:scale-105 hover:rotate-1 hover:shadow-[0_0_30px_rgba(255,156,85,0.2)] opacity-0 animate-on-scroll" style={{ transitionDelay: '600ms' }}>
                <div className="flex justify-center mb-4">
                  <Palette size={32} className="text-secondary transform transition-transform duration-300 hover:scale-110" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-2 transform transition-transform duration-300 hover:scale-110">Creativity</h3>
                <p className="text-foreground/70 transform transition-transform duration-300 hover:scale-105">Musician and innovator who bridges the gap between art and technology</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
