import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import type { IntroContent } from '@shared/schema';

interface IntroOverlayProps {
  onComplete: () => void;
}

export default function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  const { data: content } = useQuery<IntroContent>({
    queryKey: ['/api/content/intro'],
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });
      
      gsap.set('.blob', { opacity: 0 });
      
      tl.to('.blob', {
        opacity: 0.6,
        duration: 1.5,
        ease: 'power2.out'
      })
      .from(cardRef.current, {
        opacity: 0,
        scale: 0.9,
        y: 30,
        duration: 1,
        ease: 'back.out(1.5)'
      }, '-=0.8')
      .from('.intro-text', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      }, '-=0.5');
    });

    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    setIsAnimatingOut(true);
    
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => onComplete()
      });

      tl.to(cardRef.current, {
        opacity: 0,
        scale: 0.95,
        y: -20,
        duration: 0.5,
        ease: 'power3.in'
      })
      .to('.blob', {
        opacity: 0,
        scale: 1.2,
        duration: 0.6,
        ease: 'power2.in'
      }, '-=0.4')
      .to(overlayRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.inOut'
      }, '-=0.2');
    });

    return () => ctx.revert();
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, hsl(220, 90%, 50%) 0%, hsl(190, 85%, 45%) 100%)'
      }}
      data-testid="intro-overlay"
    >
      {/* Animated gradient blobs */}
      <div className="blob absolute top-20 left-20 w-96 h-96 bg-accent/30 rounded-full blur-3xl" />
      <div className="blob absolute bottom-20 right-20 w-80 h-80 bg-secondary/30 rounded-full blur-3xl" />
      
      <div
        ref={cardRef}
        className="relative max-w-2xl mx-8 p-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl"
      >
        <div className="space-y-8">
          <div className="intro-text flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-yellow-300" />
            <h1 className="text-5xl font-bold tracking-tight text-white">
              {content?.name || 'Andrey Ryzhov'}
            </h1>
          </div>
          
          <div className="intro-text">
            <p className="text-xl text-white/90 leading-relaxed">
              {content?.subtitle || 'Создаю веб-приложения, которые удивляют и вдохновляют ✨'}
            </p>
          </div>

          <div className="intro-text">
            <Button
              size="lg"
              onClick={handleEnter}
              disabled={isAnimatingOut}
              className="min-w-[200px] rounded-full bg-white text-primary hover:bg-white/90 hover:scale-105 transition-all shadow-lg"
              data-testid="button-enter"
            >
              {content?.buttonText || 'Погнали! 🚀'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
