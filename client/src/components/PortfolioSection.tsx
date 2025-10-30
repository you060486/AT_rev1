import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

// TODO: remove mock data - replace with real projects
const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'Full-Stack Development',
    description: 'Современная платформа электронной коммерции с микросервисной архитектурой',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    gradient: 'from-red-500/20 to-orange-500/20'
  },
  {
    id: 2,
    title: 'Analytics Dashboard',
    category: 'Data Visualization',
    description: 'Интерактивная панель аналитики с real-time обновлениями данных',
    tech: ['TypeScript', 'D3.js', 'WebSocket', 'Redis'],
    gradient: 'from-blue-500/20 to-cyan-500/20'
  },
  {
    id: 3,
    title: 'Social Network',
    category: 'Web Application',
    description: 'Социальная сеть с фокусом на приватность и безопасность пользователей',
    tech: ['Next.js', 'GraphQL', 'MongoDB', 'AWS'],
    gradient: 'from-purple-500/20 to-pink-500/20'
  },
  {
    id: 4,
    title: 'AI Chat Interface',
    category: 'Machine Learning',
    description: 'Интеллектуальный чат-интерфейс с обработкой естественного языка',
    tech: ['Python', 'FastAPI', 'OpenAI', 'Vue.js'],
    gradient: 'from-green-500/20 to-emerald-500/20'
  },
  {
    id: 5,
    title: 'Project Management Tool',
    category: 'SaaS',
    description: 'Инструмент для управления проектами с канбан-досками и Gantt-диаграммами',
    tech: ['React', 'Express', 'PostgreSQL', 'Tailwind'],
    gradient: 'from-yellow-500/20 to-amber-500/20'
  },
  {
    id: 6,
    title: 'Video Streaming Service',
    category: 'Media Platform',
    description: 'Платформа для потокового видео с адаптивной потоковой передачей',
    tech: ['React', 'FFmpeg', 'HLS', 'CDN'],
    gradient: 'from-indigo-500/20 to-violet-500/20'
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
        y: 100,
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
        y: 80,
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
      className="min-h-screen py-24 px-8"
      data-testid="portfolio-section"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          ref={titleRef}
          className="text-5xl md:text-6xl lg:text-7xl font-bold mb-16 tracking-tight"
          data-testid="portfolio-title"
        >
          Избранные работы
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`project-card group relative overflow-hidden rounded-md border border-border bg-gradient-to-br ${project.gradient} hover-elevate active-elevate-2 transition-all duration-300`}
              data-testid={`project-card-${index}`}
            >
              <div className="p-8 h-full flex flex-col">
                <div className="flex-1 space-y-4">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">
                    {project.category}
                  </span>
                  
                  <h3 className="text-3xl font-bold tracking-tight">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1 rounded-full bg-background/50 border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => console.log(`View project ${project.id}`)}
                    data-testid={`button-view-${index}`}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Детали
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => console.log(`View code ${project.id}`)}
                    data-testid={`button-code-${index}`}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Код
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
