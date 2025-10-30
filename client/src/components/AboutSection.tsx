import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Zap, Users, Target } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    icon: Code2,
    title: 'Чистый код',
    description: 'Пишу читаемый, поддерживаемый код, который работает годами'
  },
  {
    icon: Zap,
    title: 'Производительность',
    description: 'Оптимизирую каждый байт для максимальной скорости работы'
  },
  {
    icon: Users,
    title: 'Командная работа',
    description: 'Эффективно работаю в команде, делюсь знаниями'
  },
  {
    icon: Target,
    title: 'Фокус на результат',
    description: 'Решаю бизнес-задачи, а не просто пишу код'
  }
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(leftRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'top 40%',
          scrub: 1
        },
        opacity: 0,
        x: -100,
        ease: 'power3.out'
      });

      gsap.from(rightRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'top 40%',
          scrub: 1
        },
        opacity: 0,
        x: 100,
        ease: 'power3.out'
      });

      gsap.from('.skill-item', {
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
      id="about"
      ref={sectionRef}
      className="min-h-screen py-24 px-8 bg-muted/30"
      data-testid="about-section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div ref={leftRef} className="space-y-8">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight" data-testid="about-title">
              Подход к работе
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Я верю, что качественный код — это не просто рабочий код. Это код, который решает реальные бизнес-задачи, легко поддерживается и масштабируется.
              </p>
              
              <p>
                Каждый проект — это возможность создать нечто значимое. Я не ищу легких путей, а выбираю правильные решения, даже если они требуют больше времени.
              </p>

              <p className="font-accent font-medium text-foreground text-xl">
                Результат говорит сам за себя — мои проекты работают и приносят пользу.
              </p>
            </div>
          </div>

          <div ref={rightRef} className="space-y-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={index}
                  className="skill-item flex gap-6 p-6 rounded-md border border-border bg-background hover-elevate transition-all"
                  data-testid={`skill-item-${index}`}
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold">{skill.title}</h3>
                    <p className="text-muted-foreground">{skill.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
