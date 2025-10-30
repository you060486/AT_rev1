import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PortfolioContent } from '@shared/schema';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const { data: content } = useQuery<PortfolioContent>({
    queryKey: ['/api/content/portfolio'],
  });

  const projects = content?.projects || [];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1
        },
        opacity: 0,
        y: 60,
        ease: 'power3.out'
      });

      gsap.from('.project-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'top 30%',
          scrub: 1
        },
        opacity: 0,
        y: 50,
        stagger: 0.1,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30"
      data-testid="portfolio-section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 space-y-4 text-center">
          <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
            {content?.sectionBadge || '💼 Портфолио'}
          </div>
          <h2
            ref={titleRef}
            className="text-5xl md:text-6xl font-bold tracking-tight"
            data-testid="portfolio-title"
          >
            {content?.sectionTitle || 'Проекты, которыми я горжусь'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="project-card group"
              data-testid={`project-card-${index}`}
            >
              <div className="relative h-full min-h-[350px] overflow-hidden rounded-3xl bg-white shadow-lg border border-border hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                {/* Project image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <div className="p-6 flex flex-col h-[calc(100%-12rem)]">
                  <div className="flex-1 space-y-3">
                    <h3 className="text-2xl font-bold tracking-tight">
                      {project.title}
                    </h3>

                    <p className="text-muted-foreground text-sm">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1.5 rounded-full bg-muted font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.link && (
                    <div className="mt-4">
                      <Button
                        size="sm"
                        className="rounded-full w-full"
                        onClick={() => window.open(project.link, '_blank')}
                        data-testid={`button-view-${index}`}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Посмотреть
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
