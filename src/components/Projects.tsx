import React, { useEffect, useRef } from 'react';
import { ExternalLink, Rocket } from 'lucide-react';

type Project = {
  id: number;
  title: string;
  description: string;
  gradient: string;
  link: string;
  logo?: string;
  logoClass?: string;
  preserveLogoColor?: boolean;
  showTitle?: boolean;
  titleClass?: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Jump Discovery",
    description: "Hyper-personalized video discovery and content recommendations for streaming platforms.",
    gradient: "from-accent/20 to-primary/20",
    link: "https://www.jumpdiscovery.com/",
    logo: "/lovable-uploads/bc7bc902-98bc-48e0-b219-361f87ee3d16.png",
    logoClass: "h-40"
  },
  {
    id: 9,
    title: "VideoIntelligence",
    description: "Video alarm intelligence for alarm receiving centers. Filter false alarms, prioritize real threats from P0–P4, and explain every decision in the operator workflow.",
    gradient: "from-primary/20 to-accent/20",
    link: "https://videointelligence.es/",
    logo: "/videointelligence-mark.png",
    logoClass: "h-20 rounded-full",
    preserveLogoColor: true,
    showTitle: true,
    titleClass: "text-3xl",
  },
  {
    id: 8,
    title: "Giggy",
    description: "Personalized concert discovery for Madrid. Pick your artists, get matching shows, and go with people who share your taste.",
    gradient: "from-secondary/20 to-primary/20",
    link: "https://www.giggy.es/",
    logo: "/giggy-logo.png",
    logoClass: "h-16",
    preserveLogoColor: true,
  },
  {
    id: 10,
    title: "Islas del Inglés",
    description: "A primary-school English game for home. Kids practice listening, speaking, reading, writing, and grammar with Pico — matching what they're learning in class.",
    gradient: "from-secondary/20 to-accent/20",
    link: "https://islasdelingles.es/",
    logo: "/islas-del-ingles.png",
    logoClass: "h-24 rounded-2xl",
    preserveLogoColor: true,
    showTitle: true,
  },
  {
    id: 2,
    title: "TagifyAI",
    description: "Automated video and image tagging powered by deep content understanding.",
    gradient: "from-primary/20 to-secondary/20",
    link: "https://www.tagifyai.com/",
    logo: "/lovable-uploads/42c75443-80a1-485c-85e9-d30fffa3531d.png",
    logoClass: "h-48" // Increased from h-40 to h-48 for TagifyAI logo
  },
  {
    id: 3,
    title: "Kuerify",
    description: "Real-time semantic metadata extraction from live and on-demand content.",
    gradient: "from-secondary/20 to-accent/30",
    link: "https://kuerify.com/",
    logo: "/lovable-uploads/131ee2d2-b358-43d2-9298-80f4f8e2ca05.png"
  },
  {
    id: 4,
    title: "Pulse Marketing AI",
    description: "AI-powered marketing strategy to drive engagement, retention, and ROI.",
    gradient: "from-accent/20 to-secondary/20",
    link: "https://www.pulsemarketingai.com/",
    logo: "/lovable-uploads/4b206c66-b20e-4fb9-a2af-8d5911624f71.png"
  },
  {
    id: 5,
    title: "Rylei.ai",
    description: "Transform your documentation into intelligent AI assistants that provide instant, accurate answers—24/7.",
    gradient: "from-primary/20 to-accent/20",
    link: "https://www.rylei.ai/",
    titleClass: "text-4xl",
  },
  {
    id: 6,
    title: "Hypermails.ai",
    description: "Supercharge your marketing outreach: discover companies, find contacts, generate AI-powered personalized emails, and launch campaigns in minutes.",
    gradient: "from-secondary/20 to-primary/20",
    link: "https://hypermails.ai/",
    titleClass: "text-4xl",
  },
  {
    id: 7,
    title: "Jump Technologies",
    description: "The AI company behind JUMP Discovery, VideoIntelligence, and the rest of the JUMP product suite.",
    gradient: "from-primary/20 to-secondary/20",
    link: "https://jumptechnologies.ai/",
    logo: "/lovable-uploads/cb032d95-a5e7-4790-85aa-da971e3403eb.png",
    logoClass: "h-20"
  }
];

const Projects = () => {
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
      const elements = sectionRef.current.querySelectorAll('.project-card');
      elements.forEach((el, i) => {
        // Add staggered delay
        (el as HTMLElement).style.transitionDelay = `${i * 100}ms`;
        observer.observe(el);
      });
    }

    return () => {
      if (sectionRef.current) {
        const elements = sectionRef.current.querySelectorAll('.project-card');
        elements.forEach(el => observer.unobserve(el));
      }
    };
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-24 bg-background relative">
      {/* Animated background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-full h-full opacity-5">
          <div className="absolute top-20 left-10 w-64 h-64 border border-primary/30 rounded-full"></div>
          <div className="absolute bottom-40 right-20 w-80 h-80 border border-accent/30 rounded-full"></div>
          <div className="absolute top-1/2 left-1/3 w-40 h-40 border border-secondary/30 rounded-full"></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading">
            <span className="text-accent flex items-center gap-2">
              <Rocket size={32} className="text-accent animate-float" />
              What I'm Building
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {projects.map((project) => (
              <div 
                key={project.id}
                className={`project-card opacity-0 card-hover rounded-xl p-6 bg-gradient-to-br border border-muted/20 ${project.gradient} transform transition-all duration-500 hover:scale-105 hover:shadow-lg`}
              >
                <div className="h-full flex flex-col">
                  {project.logo && (
                    <div className={`${project.showTitle ? 'mb-3' : 'mb-6'} h-32 flex items-center justify-center`}>
                      <img 
                        src={project.logo} 
                        alt={`${project.title} logo`}
                        className={`w-auto object-contain opacity-100 ${project.preserveLogoColor ? '' : 'filter brightness-0 invert'} ${project.logoClass || 'h-32'}`} 
                      />
                    </div>
                  )}
                  {(!project.logo || project.showTitle) && (
                    <h3 className={`font-bold mb-3 ${project.titleClass || 'text-2xl'}`}>{project.title}</h3>
                  )}
                  <p className="text-foreground/70 mb-6 flex-grow">{project.description}</p>
                  <a 
                    href={project.link}
                    className="flex items-center text-primary/90 hover:text-primary transition-colors gap-1 text-sm font-semibold mt-auto group"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit website <ExternalLink size={16} className="transform transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
