import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Zap, Target, TrendingUp, Heart, Coffee, Sparkles } from 'lucide-react';
import * as Icons from 'lucide-react';
import type { AboutContent } from '@shared/schema';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);

  const { data: content } = useQuery<AboutContent>({
    queryKey: ['/api/content/about'],
  });

  const rotatingPhrases = content?.rotatingPhrases || [];
  const skills = content?.skills || [];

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
    if (rotatingPhrases.length === 0) return;
    const interval = setInterval(() => {
      setCurrentPhraseIndex((prev) => (prev + 1) % rotatingPhrases.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, [rotatingPhrases.length]);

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
                {content?.sectionBadge || '🎯 Обо мне'}
              </div>
              <h2
                ref={titleRef}
                className="text-5xl md:text-6xl font-bold tracking-tight mb-6"
                data-testid="about-title"
              >
                {content?.sectionTitle || 'Создаю с душой'}
              </h2>
              
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  {content?.mainParagraph || 'Я верю, что хороший код — это не только про технологии, но и про людей. Создаю интерфейсы, которые решают реальные задачи бизнеса.'}
                </p>
                
                <p>
                  {content?.secondParagraph || 'После запуска проекта я допиливаю сайт с точки зрения маркетинга: метрики, A/B тесты, оптимизация конверсии. Потому что круто работающий код должен приносить результат.'}
                </p>
              </div>
            </div>

            {/* Animated rotating phrase */}
            {rotatingPhrases.length > 0 && (
              <div className="relative min-h-[60px] flex items-center">
                <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary via-accent to-secondary rounded-full" />
                <div className="pl-8 w-full">
                  {rotatingPhrases.map((phrase, index) => {
                    const colors = ['text-primary', 'text-accent', 'text-secondary'];
                    return (
                      <div
                        key={index}
                        className={`flex items-center gap-3 absolute transition-all duration-700 ${
                          index === currentPhraseIndex
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-4 pointer-events-none'
                        }`}
                      >
                        <Sparkles className={`w-5 h-5 ${colors[index % colors.length]}`} />
                        <span className="text-base font-semibold">{phrase}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: Skills - Desktop grid, Mobile swipe */}
          {/* Desktop: grid */}
          <div className="hidden sm:grid grid-cols-2 gap-4">
            {skills.map((skill, index) => {
              const Icon = (Icons as any)[skill.icon] || Sparkles;
              const colors = [
                'from-blue-500 to-cyan-500',
                'from-yellow-500 to-orange-500',
                'from-orange-500 to-red-500',
                'from-emerald-500 to-green-500'
              ];
              return (
                <div
                  key={skill.id}
                  className="skill-card group p-6 bg-white rounded-2xl border border-border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col"
                  data-testid={`skill-item-${index}`}
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${colors[index % colors.length]} mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-bold mb-1">{skill.title}</h3>
                  <p className="text-sm text-muted-foreground">{skill.description}</p>
                </div>
              );
            })}
          </div>

          {/* Mobile: horizontal swipe carousel with staggered/overlapping cards */}
          <div className="sm:hidden relative -mx-8 px-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
            <div className="flex gap-4 pb-4">
              {skills.map((skill, index) => {
                const Icon = (Icons as any)[skill.icon] || Sparkles;
                const colors = [
                  'from-blue-500 to-cyan-500',
                  'from-yellow-500 to-orange-500',
                  'from-orange-500 to-red-500',
                  'from-emerald-500 to-green-500'
                ];
                // Stagger cards vertically
                const topOffset = index * 12;
                // Scale cards slightly different
                const scale = 1 - (index * 0.02);
                
                return (
                  <div
                    key={skill.id}
                    className="skill-card flex-shrink-0 w-[75%] snap-start"
                    style={{ marginTop: `${topOffset}px` }}
                    data-testid={`skill-item-${index}`}
                  >
                    <div 
                      className="p-5 bg-white rounded-2xl border border-border shadow-lg transition-all duration-300 flex flex-col relative"
                      style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}
                    >
                      <div className={`inline-flex p-2.5 rounded-xl bg-gradient-to-br ${colors[index % colors.length]} mb-2`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      
                      <h3 className="text-base font-bold mb-1 whitespace-nowrap overflow-hidden text-ellipsis">{skill.title}</h3>
                      <p className="text-xs text-muted-foreground whitespace-nowrap overflow-hidden text-ellipsis">{skill.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
