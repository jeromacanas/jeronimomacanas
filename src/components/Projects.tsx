
import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';

// Project data
const projects = [
  {
    id: 1,
    title: "Jump Discovery",
    description: "Hyper-personalized video discovery and content recommendations for streaming platforms.",
    gradient: "from-accent/20 to-primary/20",
    link: "https://www.jumpdiscovery.com/"
  },
  {
    id: 2,
    title: "TagifyAI",
    description: "Automated video and image tagging powered by deep content understanding.",
    gradient: "from-primary/20 to-secondary/20",
    link: "https://www.tagifyai.com/"
  },
  {
    id: 3,
    title: "Kuerify",
    description: "Real-time semantic metadata extraction from live and on-demand content.",
    gradient: "from-secondary/20 to-accent/30",
    link: "https://kuerify.com/"
  },
  {
    id: 4,
    title: "Pulse Marketing AI",
    description: "AI-powered marketing strategy to drive engagement, retention, and ROI.",
    gradient: "from-accent/20 to-secondary/20",
    link: "https://www.pulsemarketingai.com/"
  },
  {
    id: 5,
    title: "Rylei.ai",
    description: "Transform your documentation into intelligent AI assistants that provide instant, accurate answers—24/7.",
    gradient: "from-primary/20 to-accent/20",
    link: "https://www.rylei.ai/"
  },
  {
    id: 6,
    title: "Hypermails.ai",
    description: "Supercharge your marketing outreach: discover companies, find contacts, generate AI-powered personalized emails, and launch campaigns in minutes.",
    gradient: "from-secondary/20 to-primary/20",
    link: "https://hypermails.ai/"
  },
  {
    id: 7,
    title: "Jump Technologies",
    description: "The AI powerhouse behind all these products. Agentic systems for media, marketing, and enterprise automation.",
    gradient: "from-primary/20 to-secondary/20",
    link: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading">
            <span className="text-accent">🚀</span> What I'm Building
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {projects.map((project, index) => (
              <div 
                key={project.id}
                className={`card-hover rounded-xl p-6 bg-gradient-to-br border border-muted/20 ${project.gradient}`}
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className="h-full flex flex-col">
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-foreground/70 mb-6 flex-grow">{project.description}</p>
                  <a 
                    href={project.link}
                    className="flex items-center text-primary/90 hover:text-primary transition-colors gap-1 text-sm font-semibold mt-auto"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit website <ExternalLink size={16} />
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
