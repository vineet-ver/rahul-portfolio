import { Button } from '@/components/ui/button';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { ThreeScene } from './ThreeScene';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-16 md:pt-32 md:items-center px-4"
    >
      <ThreeScene />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background -z-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        <div className="animate-fade-in-up space-y-6 sm:space-y-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            <span className="block text-foreground mb-2" data-testid="text-hero-title">
              Building the Future
            </span>
            <span className="block gradient-text" data-testid="text-hero-subtitle">
              One Project at a Time
            </span>
          </h1>

          <p
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed px-4"
            data-testid="text-hero-description"
          >
            App & Game Developer crafting innovative digital experiences with
            cutting-edge technology and creative solutions
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4">
            <Button
              onClick={() => scrollToSection('projects')}
              size="lg"
              className="glass-strong text-foreground border border-primary/30 hover:border-primary/50 glow-primary text-base px-6 sm:px-8 w-full sm:w-auto"
              data-testid="button-view-projects"
            >
              View Projects
            </Button>
            <Button
              onClick={() => scrollToSection('contact')}
              size="lg"
              variant="outline"
              className="glass text-foreground border-foreground/20 hover:border-highlight/50 text-base px-6 sm:px-8 w-full sm:w-auto"
              data-testid="button-contact-hero"
            >
              Contact Me
            </Button>
          </div>

          <div className="flex items-center justify-center gap-6 pt-6 sm:pt-8">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-highlight transition-colors"
              data-testid="link-github"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-highlight transition-colors"
              data-testid="link-linkedin"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:hello@example.com"
              className="text-muted-foreground hover:text-highlight transition-colors"
              data-testid="link-email"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={() => scrollToSection('projects')}
          className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-highlight transition-all animate-float hidden sm:block"
          data-testid="button-scroll-down"
        >
          <ArrowDown size={32} />
        </button>
      </div>
    </section>
  );
}
