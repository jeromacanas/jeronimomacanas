import React from 'react';
import { Mail, Linkedin, X, ArrowRight, Github } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();

  const handleEmailClick = () => {
    // Copy email to clipboard
    navigator.clipboard.writeText("jeromacanas@gmail.com");
    toast({
      title: "Email copied!",
      description: "Email address copied to clipboard.",
    });
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-muted/30 to-muted/10 rounded-2xl p-8 md:p-12 border border-muted/20">
            <h2 className="text-3xl md:text-5xl font-bold mb-8 font-heading">
              <span className="text-gradient flex items-center gap-2">
                <Mail size={32} className="text-accent animate-float" />
                Let's Connect
              </span>
              Get in Touch
            </h2>
            
            <p className="text-lg text-foreground/80 mb-8 max-w-2xl">
              Whether it's a business idea, a musical collaboration, or a shared curiosity — I'd love to hear from you. Reach out through any of these channels.
            </p>
            
            <div className="max-w-2xl space-y-8">
              {/* Email Contact */}
              <div onClick={handleEmailClick} className="flex items-center gap-4 p-4 bg-muted/20 rounded-lg cursor-pointer hover:bg-muted/40 transition-colors group">
                <div className="p-3 rounded-full bg-primary/20">
                  <Mail size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-medium">Email</h3>
                  <p className="text-foreground/70">jeromacanas@gmail.com</p>
                </div>
                <ArrowRight size={20} className="ml-auto text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              {/* LinkedIn */}
              <a href="https://www.linkedin.com/in/jmacanas" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center gap-4 p-4 bg-muted/20 rounded-lg hover:bg-muted/40 transition-colors group">
                <div className="p-3 rounded-full bg-[#0A66C2]/20">
                  <Linkedin size={24} className="text-[#0A66C2]" />
                </div>
                <div>
                  <h3 className="text-lg font-medium">LinkedIn</h3>
                  <p className="text-foreground/70">linkedin.com/in/jmacanas</p>
                </div>
                <ArrowRight size={20} className="ml-auto text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              
              {/* X (formerly Twitter) */}
              <a href="https://x.com/jeronimomacanas" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center gap-4 p-4 bg-muted/20 rounded-lg hover:bg-muted/40 transition-colors group">
                <div className="p-3 rounded-full bg-[#000000]/20">
                  <X size={24} className="text-[#000000]" />
                </div>
                <div>
                  <h3 className="text-lg font-medium">X</h3>
                  <p className="text-foreground/70">x.com/jeronimomacanas</p>
                </div>
                <ArrowRight size={20} className="ml-auto text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              {/* GitHub */}
              <a href="https://github.com/jeromacanas" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center gap-4 p-4 bg-muted/20 rounded-lg hover:bg-muted/40 transition-colors group">
                <div className="p-3 rounded-full bg-[#333333]/20">
                  <Github size={24} className="text-[#333333]" />
                </div>
                <div>
                  <h3 className="text-lg font-medium">GitHub</h3>
                  <p className="text-foreground/70">github.com/jeromacanas</p>
                </div>
                <ArrowRight size={20} className="ml-auto text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
