// Projects.jsx
import React from 'react';

function Projects() {
  const projects = [
    {
      title: "Food Delivery Website",
      tech: ["React.js", "Tailwind CSS"],
      period: "Jan 2025 – Apr 2025",
      description:
        "Built responsive frontend using reusable components, props and hooks. Styled with Tailwind for clean modern UI/UX.",
      highlights: [
        "Reusable React Components",
        "Responsive Design",
        "Modern UI/UX"
      ],
      // Add your image path here
      image: "https://images.pexels.com/photos/4392031/pexels-photo-4392031.jpeg", 
      link: "#" // Add live link if available
    },
    {
      title: "Flight Route Optimization",
      tech: ["C++", "Graph Algorithms"],
      period: "May 2024 – Jul 2024",
      description:
        "Implemented Dijkstra's & Bellman-Ford algorithms for optimized flight routes considering distance, time, cost and layovers.",
      highlights: [
        "Dijkstra's Algorithm",
        "Bellman-Ford Algorithm",
        "Route Optimization"
      ],
      // Add your image path here
      image: "https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg",
      link: "#"
    },
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="relative inline-block">
              Projects
              <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-primary rounded-full" />
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="group animate-fade-up-delay flex flex-col h-full"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="border border-border rounded-xl overflow-hidden bg-card shadow-sm hover:shadow-xl transition-all duration-300 hover:border-primary/50 hover:-translate-y-1 flex flex-col h-full">
                  
                  {/* Image Area */}
                  <div className="relative h-48 overflow-hidden bg-muted">
                    {/* Placeholder color if image fails to load */}
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/20 text-4xl font-bold">
                      {project.title[0]}
                    </div>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {e.target.style.display='none'}} // Fallback if no image
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white font-medium px-4 py-2 border border-white/50 rounded-full backdrop-blur-sm">
                        View Project
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col grow">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded shrink-0 ml-2">
                        {project.period}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <p className="text-muted-foreground mb-6 text-sm leading-relaxed grow">
                      {project.description}
                    </p>

                    <div className="pt-4 border-t border-border mt-auto">
                      <h4 className="text-sm font-semibold mb-3 text-foreground">Highlights:</h4>
                      <ul className="space-y-2">
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-center text-sm text-muted-foreground">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;