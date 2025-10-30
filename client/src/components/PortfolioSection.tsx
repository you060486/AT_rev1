import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'Сайт франшизы',
    category: 'Корпоративный сайт',
    description: 'Презентационный веб-сайт для франшизы в строгом корпоративном стиле',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    gradient: 'from-slate-600 to-blue-700',
    size: 'large' // col-span-8
  },
  {
    id: 2,
    title: 'Студия маникюра',
    category: 'Лендинг',
    description: 'Минималистичный веб-сайт для мастера маникюра с онлайн-записью',
    tech: ['Next.js', 'Framer Motion', 'Supabase'],
    gradient: 'from-cyan-400 to-blue-500',
    size: 'medium' // col-span-4
  },
  {
    id: 3,
    title: 'AI Chat Platform',
    category: 'Web App',
    description: 'Веб-приложение с доступом к ИИ чат-ботам, недоступным в РФ',
    tech: ['React', 'Node.js', 'OpenAI API', 'WebSocket'],
    gradient: 'from-orange-500 to-red-500',
    size: 'large' // col-span-8
  }
];

export default function PortfolioSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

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

  const getSizeClass = (size: string) => {
    switch (size) {
      case 'large': return 'md:col-span-8';
      case 'medium': return 'md:col-span-4';
      default: return 'md:col-span-6';
    }
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-24 px-8 bg-muted/30"
      data-testid="portfolio-section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 space-y-4">
          <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
            💼 Портфолио
          </div>
          <h2
            ref={titleRef}
            className="text-5xl md:text-6xl font-bold tracking-tight"
            data-testid="portfolio-title"
          >
            Примеры работ
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`project-card group ${getSizeClass(project.size)}`}
              data-testid={`project-card-${index}`}
            >
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-3xl bg-white shadow-lg border border-border hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 group-hover:opacity-20 transition-opacity`} />
                
                <div className="relative p-8 h-full flex flex-col">
                  <div className="flex-1 space-y-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {project.category}
                    </span>
                    
                    <h3 className="text-3xl font-bold tracking-tight">
                      {project.title}
                    </h3>

                    <p className="text-muted-foreground">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-3 py-1.5 rounded-full bg-muted font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="sm"
                      className="rounded-full"
                      onClick={() => console.log(`View project ${project.id}`)}
                      data-testid={`button-view-${index}`}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Посмотреть
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-full"
                      onClick={() => console.log(`View code ${project.id}`)}
                      data-testid={`button-code-${index}`}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Код
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
