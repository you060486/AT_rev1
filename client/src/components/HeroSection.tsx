import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';
import { ArrowDown, Code2, Palette, Zap } from 'lucide-react';
import type { HeroContent } from '@shared/schema';

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const shapeRef = useRef<HTMLDivElement>(null);

  const { data: content } = useQuery<HeroContent>({
    queryKey: ['/api/content/hero'],
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.from('.hero-text', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      })
      .from('.hero-badge', {
        opacity: 0,
        scale: 0.8,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.7)'
      }, '-=0.4')
      .from('.hero-cta', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.3');

      // Floating animation for the shape
      gsap.to(shapeRef.current, {
        y: -20,
        rotation: 5,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      });

      gsap.to('.floating-badge', {
        y: -10,
        duration: 2,
        stagger: 0.3,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const badges = [
    { icon: Code2, label: 'React', color: 'from-blue-500 to-cyan-500' },
    { icon: Zap, label: 'Fast', color: 'from-yellow-500 to-orange-500' },
    { icon: Palette, label: 'Design', color: 'from-purple-500 to-pink-500' }
  ];

  return (
    <section
      ref={heroRef}
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, hsl(210, 40%, 98%) 0%, hsl(220, 40%, 96%) 50%, hsl(190, 40%, 96%) 100%)'
      }}
      data-testid="hero-section"
    >
      {/* Animated gradient blobs */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left: Text content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="hero-text inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
              {content?.badge || '👋 Привет, я Андрей!'}
            </div>
            
            <h1
              className="hero-text text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight"
              data-testid="hero-name"
            >
              {content?.mainText || 'Создаю'}
              <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent leading-tight">
                {content?.highlightText || 'крутые штуки'}
              </span>
              {content?.subText || 'для веба'}
            </h1>

            <p
              className="hero-text text-xl md:text-2xl text-muted-foreground leading-relaxed font-accent"
              data-testid="hero-tagline"
            >
              {content?.tagline || 'Фронтенд разработчик, который превращает идеи в интерактивные веб-приложения'}
            </p>
          </div>

          <div className="hero-cta flex flex-wrap gap-4">
            <Button
              size="lg"
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="rounded-full px-8 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-all"
              data-testid="button-view-work"
            >
              {content?.ctaWorkButton || 'Посмотреть работы ✨'}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="rounded-full px-8 hover:scale-105 transition-all"
              data-testid="button-contact"
            >
              {content?.ctaContactButton || 'Написать мне'}
            </Button>
          </div>
        </div>

        {/* Right: Floating illustration with badges */}
        <div className="relative h-[500px] flex items-center justify-center">
          <div
            ref={shapeRef}
            className="w-80 h-80 bg-gradient-to-br from-primary via-accent to-secondary rounded-[40%_60%_70%_30%/60%_30%_70%_40%] opacity-20"
          />

          {badges.map((badge, index) => {
            const Icon = badge.icon;
            const positions = [
              'top-10 right-10',
              'bottom-20 left-10',
              'top-40 left-20'
            ];

            return (
              <div
                key={index}
                className={`floating-badge hero-badge absolute ${positions[index]} p-4 bg-white rounded-2xl shadow-xl border border-border`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="mt-2 text-sm font-semibold text-center">{badge.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce" data-testid="scroll-hint">
        <span className="max-sm:hidden text-sm font-medium text-muted-foreground" data-testid="scroll-hint-desktop">Скролл</span>
        <span className="sm:hidden text-sm font-medium text-muted-foreground" data-testid="scroll-hint-mobile">Свайп</span>
        <ArrowDown className="w-5 h-5 text-muted-foreground" />
      </div>
    </section>
  );
}
