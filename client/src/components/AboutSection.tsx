import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Zap, Target, TrendingUp, Heart, Coffee, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const rotatingPhrases = [
  { text: 'Быстро, красиво, эффективно', icon: Sparkles, color: 'text-primary' },
  { text: 'Фокус на результат бизнеса', icon: Sparkles, color: 'text-accent' },
  { text: 'Конверсия и продажи', icon: Sparkles, color: 'text-secondary' }
];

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
    icon: TrendingUp,
    title: 'Маркетинг',
    description: 'Допиливаю сайт с точки зрения продаж и привлечения клиентов',
    color: 'from-orange-500 to-red-500'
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
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);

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

  // Rotating phrases animation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhraseIndex((prev) => (prev + 1) % rotatingPhrases.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 px-8"
      data-testid="about-section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Text content */}
          <div className="space-y-8">
            <div>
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
                
                <p>
                  Помимо технической реализации, я допиливаю сайт с точки зрения маркетинга — он становится продающим и привлекающим клиентов.
                </p>
                
                <p className="text-xl font-accent font-semibold text-foreground flex items-center gap-2">
                  <Heart className="w-5 h-5 text-accent inline" />
                  Делаю с любовью, пью много кофе
                  <Coffee className="w-5 h-5 text-amber-500 inline" />
                </p>
              </div>
            </div>

            {/* Animated rotating phrase */}
            <div className="relative min-h-[60px] flex items-center">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary via-accent to-secondary rounded-full" />
              <div className="pl-8 w-full">
                {rotatingPhrases.map((phrase, index) => {
                  const Icon = phrase.icon;
                  return (
                    <div
                      key={index}
                      className={`flex items-center gap-3 absolute transition-all duration-700 ${
                        index === currentPhraseIndex
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-4 pointer-events-none'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${phrase.color}`} />
                      <span className="text-base font-semibold">{phrase.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Skills grid */}
          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={index}
                  className="skill-card group p-6 bg-white rounded-2xl border border-border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                  data-testid={`skill-item-${index}`}
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${skill.color} mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-bold mb-1">{skill.title}</h3>
                  <p className="text-sm text-muted-foreground">{skill.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
