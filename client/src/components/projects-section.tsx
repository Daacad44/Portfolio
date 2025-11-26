import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@shared/schema";

interface ProjectsSectionProps {
  isAdminView?: boolean;
}

export default function ProjectsSection({ isAdminView = false }: ProjectsSectionProps) {
  const queryEndpoint = isAdminView ? "/api/projects" : "/api/projects/featured";
  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: [queryEndpoint],
  });

  const openLivePreview = (url: string | null) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  if (isLoading) {
    return (
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="animate-pulse">Loading projects...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-projects-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-projects-subtitle">
            A showcase of my latest work and creative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects?.map((project, index) => (
            <Card key={project.id} className="overflow-hidden card-hover" data-testid={`card-project-${index}`}>
              <div className="project-preview">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                  data-testid={`img-project-${index}`}
                />
                <div className="project-overlay">
                  <div className="text-center text-white">
                    <Button
                      onClick={() => openLivePreview(project.liveUrl)}
                      className="px-6 py-3 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30 hover:bg-white/30 transition-all mb-4"
                      data-testid={`button-live-preview-${index}`}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Preview
                    </Button>
                    <p className="text-sm">Click to view live demo</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2" data-testid={`text-project-title-${index}`}>
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4" data-testid={`text-project-desc-${index}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary" 
                      className="text-xs"
                      data-testid={`badge-tech-${index}-${techIndex}`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="flex space-x-3">
                  <Button 
                    className="flex-1" 
                    size="sm"
                    onClick={() => openLivePreview(project.liveUrl)}
                    data-testid={`button-view-details-${index}`}
                  >
                    View Details
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => project.githubUrl && window.open(project.githubUrl, '_blank')}
                    data-testid={`button-github-${index}`}
                  >
                    <Github className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}

        </div>
      </div>

    </section>
  );
}
