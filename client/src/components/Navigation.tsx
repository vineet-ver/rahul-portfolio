import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-4 md:py-5' : 'supports-[backdrop-filter]:bg-background/70 backdrop-blur py-4 md:py-5'
      }`}
      data-testid="nav-main"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection('hero')}
            className="text-2xl font-bold gradient-text tracking-tight"
            data-testid="button-logo"
          >
            Portfolio
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('projects')}
              className="text-foreground hover:text-highlight transition-colors font-medium"
              data-testid="link-nav-projects"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-foreground hover:text-highlight transition-colors font-medium"
              data-testid="link-nav-about"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-foreground hover:text-highlight transition-colors font-medium"
              data-testid="link-nav-contact"
            >
              Contact
            </button>
            <Button
              onClick={() => scrollToSection('contact')}
              className="bg-primary hover:bg-primary/90 glow-primary"
              data-testid="button-cta-nav"
            >
              Get In Touch
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-foreground p-2"
            data-testid="button-nav-toggle"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 glass-strong rounded-md p-4 space-y-3 animate-fade-in">
            <button
              onClick={() => scrollToSection('projects')}
              className="block w-full text-left text-foreground hover:text-highlight transition-colors font-medium py-2"
              data-testid="link-nav-projects"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-foreground hover:text-highlight transition-colors font-medium py-2"
              data-testid="link-nav-about"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left text-foreground hover:text-highlight transition-colors font-medium py-2"
              data-testid="link-nav-contact"
            >
              Contact
            </button>
            <Button
              onClick={() => scrollToSection('contact')}
              className="w-full bg-primary hover:bg-primary/90"
              data-testid="button-cta-mobile"
            >
              Get In Touch
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
