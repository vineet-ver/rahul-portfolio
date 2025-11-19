import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const SKILLS = [
  { name: 'React & TypeScript', level: 95 },
  { name: 'Node.js & Express', level: 90 },
  { name: 'Three.js & WebGL', level: 85 },
  { name: 'PostgreSQL & MongoDB', level: 88 },
  { name: 'Tailwind CSS', level: 92 },
  { name: 'Game Development', level: 80 },
];

const EXPERIENCE = [
  {
    year: '2023 - Present',
    title: 'Senior Full-Stack Developer',
    company: 'Tech Innovations Inc.',
    description: 'Leading development of cutting-edge web applications and interactive experiences',
  },
  {
    year: '2021 - 2023',
    title: 'Game Developer',
    company: 'Creative Games Studio',
    description: 'Created engaging browser-based games with advanced graphics and gameplay',
  },
  {
    year: '2019 - 2021',
    title: 'Frontend Developer',
    company: 'Digital Solutions Co.',
    description: 'Built responsive web applications with modern frameworks and best practices',
  },
];

export function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2, rootMargin: '50px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-16 sm:py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 gradient-text"
            data-testid="text-about-title"
          >
            About Me
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-about-subtitle">
            Passionate developer with expertise in building innovative digital
            experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 sm:gap-12 mb-12 sm:mb-16">
          {/* Profile */}
          <div className="lg:col-span-2 space-y-6">
            <div className="relative">
              <div className="aspect-square rounded-md overflow-hidden glass p-1 glow-primary">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop"
                  alt="Profile"
                  className="w-full h-full object-cover rounded-md"
                  data-testid="img-profile"
                />
              </div>
            </div>
            <Card className="glass-strong p-4 sm:p-6 space-y-4">
              <p className="text-sm sm:text-base text-foreground leading-relaxed" data-testid="text-bio">
                I'm a passionate developer who loves creating immersive digital
                experiences. With a strong foundation in both web development and
                game design, I bring creative solutions to complex challenges.
              </p>
              <p className="text-sm sm:text-base text-foreground leading-relaxed">
                My work combines technical expertise with artistic vision,
                resulting in products that are both functional and beautiful.
              </p>
            </Card>
          </div>

          {/* Skills */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-4 sm:mb-6" data-testid="text-skills-title">
              Technical Skills
            </h3>
            <div className="space-y-4 sm:space-y-6 overflow-visible">
              {SKILLS.map((skill, index) => (
                <div
                  key={skill.name}
                  className="space-y-2 animate-fade-in-up"
                  style={{
                    animationDelay: isVisible ? `${index * 100}ms` : '0ms',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm sm:text-base font-medium text-foreground w-full max-w-full break-words" data-testid={`text-skill-${index}`} style={{ wordBreak: 'break-word' }}>
                      {skill.name}
                    </span>
                    <span className="text-xs sm:text-sm text-muted-foreground" data-testid={`text-skill-level-${index}`}>
                      {skill.level}%
                    </span>
                  </div>
                  <Progress
                    value={isVisible ? skill.level : 0}
                    className="h-2 bg-muted"
                    data-testid={`progress-skill-${index}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-6 sm:mb-8 text-center" data-testid="text-experience-title">
            Professional Experience
          </h3>
          <div className="space-y-4 sm:space-y-6">
            {EXPERIENCE.map((exp, index) => (
              <Card
                key={index}
                className="glass-strong p-4 sm:p-6 hover-elevate transition-all duration-300 animate-fade-in-up"
                style={{
                  animationDelay: isVisible ? `${index * 150}ms` : '0ms',
                }}
                data-testid={`card-experience-${index}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-3">
                  <div>
                    <h4 className="text-lg sm:text-xl font-semibold text-foreground" data-testid={`text-exp-title-${index}`}>
                      {exp.title}
                    </h4>
                    <p className="text-highlight font-mono text-xs sm:text-sm" data-testid={`text-exp-company-${index}`}>
                      {exp.company}
                    </p>
                  </div>
                  <Badge variant="secondary" className="glass w-fit" data-testid={`badge-exp-year-${index}`}>
                    {exp.year}
                  </Badge>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground" data-testid={`text-exp-desc-${index}`}>
                  {exp.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
