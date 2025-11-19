import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ExternalLink, Github } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { Project } from '@shared/schema';

export function Projects() {
  const [filter, setFilter] = useState<'all' | 'app' | 'game'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ['/api/projects'],
  });

  const filteredProjects = projects.filter(
    (project) => filter === 'all' || project.category === filter
  );

  return (
    <section id="projects" className="py-16 sm:py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 gradient-text"
            data-testid="text-projects-title"
          >
            Featured Projects
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-projects-subtitle">
            A showcase of innovative applications and games built with modern
            technologies
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex justify-center gap-2 sm:gap-3 mb-8 sm:mb-12 flex-wrap">
          <Button
            onClick={() => setFilter('all')}
            variant={filter === 'all' ? 'default' : 'outline'}
            className={filter === 'all' ? 'glow-primary' : 'glass'}
            data-testid="button-filter-all"
          >
            All Projects
          </Button>
          <Button
            onClick={() => setFilter('app')}
            variant={filter === 'app' ? 'default' : 'outline'}
            className={filter === 'app' ? 'glow-primary' : 'glass'}
            data-testid="button-filter-apps"
          >
            Web Apps
          </Button>
          <Button
            onClick={() => setFilter('game')}
            variant={filter === 'game' ? 'default' : 'outline'}
            className={filter === 'game' ? 'glow-primary' : 'glass'}
            data-testid="button-filter-games"
          >
            Games
          </Button>
        </div>

        {/* Loading state */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden bg-card/50 backdrop-blur-sm">
                <Skeleton className="aspect-video w-full" />
                <div className="p-6 space-y-4">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Projects grid */}
        {!isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card
                key={project.id}
                className="group overflow-hidden hover-elevate cursor-pointer transition-all duration-300 animate-fade-in-up bg-card/50 backdrop-blur-sm"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedProject(project)}
                data-testid={`card-project-${project.id}`}
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    data-testid={`img-project-${project.id}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-sm text-foreground" data-testid={`text-description-${project.id}`}>
                      Click to view details
                    </p>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-foreground" data-testid={`text-title-${project.id}`}>
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-desc-${project.id}`}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="glass"
                        data-testid={`badge-tech-${project.id}-${tech}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.techStack.length > 3 && (
                      <Badge variant="secondary" className="glass">
                        +{project.techStack.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No projects found in this category.
            </p>
          </div>
        )}

        {/* Project Detail Modal */}
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-3xl sm:max-w-4xl p-0 md:p-8 glass-strong" data-testid="dialog-project-detail">
            {selectedProject && (
              <>
                <DialogHeader className="px-6 pt-6 md:px-0 md:pt-0">
                  <DialogTitle className="text-2xl font-bold gradient-text" data-testid="text-modal-title">
                    {selectedProject.title}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-6 overflow-y-auto max-h-[70vh] pr-2 px-6 pb-6 md:px-0 md:pb-0" data-testid="scroll-project-modal">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full aspect-video object-cover rounded-md"
                    data-testid="img-modal-project"
                  />
                  <p className="text-foreground leading-relaxed" data-testid="text-modal-description">
                    {selectedProject.longDescription}
                  </p>
                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground mb-3">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="glass"
                          data-testid={`badge-modal-tech-${tech}`}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3">
                    {selectedProject.liveUrl && (
                      <Button
                        asChild
                        className="glow-emerald"
                        data-testid="button-live-demo"
                      >
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid="link-live-demo"
                        >
                          <ExternalLink className="mr-2" size={16} />
                          Live Demo
                        </a>
                      </Button>
                    )}
                    {selectedProject.githubUrl && (
                      <Button
                        asChild
                        variant="outline"
                        className="glass"
                        data-testid="button-github"
                      >
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid="link-view-code"
                        >
                          <Github className="mr-2" size={16} />
                          View Code
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
