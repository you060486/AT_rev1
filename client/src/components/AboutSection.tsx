import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Zap, Users, Target, Heart, Coffee } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    icon: Code2,
    title: 'Чистый код',
    description: 'Пишу код, который приятно читать и легко поддерживать',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Zap,
    title: 'Скорость',
    description: 'Каждая миллисекунда важна — оптимизирую по максимуму',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Users,
    title: 'Команда',
    description: 'Делюсь знаниями и расту вместе с другими',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Target,
    title: 'Результат',
    description: 'Решаю задачи бизнеса, а не просто делаю красиво',
    color: 'from-emerald-500 to-green-500'
  }
];

export default function AboutSection() {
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

      gsap.from('.skill-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'top 30%',
          scrub: 1
        },
        opacity: 0,
        y: 40,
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
      className="py-24 px-8"
      data-testid="about-section"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4">
            🎯 Подход к работе
          </div>
          <h2
            ref={titleRef}
            className="text-5xl md:text-6xl font-bold tracking-tight mb-6"
            data-testid="about-title"
          >
            Создаю с душой
          </h2>
          
          <div className="space-y-4 text-lg text-muted-foreground">
            <p>
              Я верю, что хороший код — это не просто рабочий код. Это код, который решает настоящие проблемы, работает быстро и не вызывает головной боли через полгода.
            </p>
            
            <p className="text-xl font-accent font-semibold text-foreground flex items-center gap-2">
              <Heart className="w-5 h-5 text-accent inline" />
              Делаю с любовью, пью много кофе
              <Coffee className="w-5 h-5 text-amber-500 inline" />
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="skill-card group p-8 bg-white rounded-3xl border border-border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                data-testid={`skill-item-${index}`}
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${skill.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-2">{skill.title}</h3>
                <p className="text-muted-foreground">{skill.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
