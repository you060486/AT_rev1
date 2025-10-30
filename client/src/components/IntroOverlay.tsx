import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';

interface IntroOverlayProps {
  onComplete: () => void;
}

export default function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });
      
      tl.from(cardRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: 'power3.out'
      })
      .from('.intro-line', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.15,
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
        duration: 0.6,
        ease: 'power3.inOut'
      })
      .to(overlayRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: 'power3.inOut'
      }, '-=0.4');
    });

    return () => ctx.revert();
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      data-testid="intro-overlay"
    >
      <div
        ref={cardRef}
        className="max-w-2xl mx-8 p-12 border border-border rounded-md"
      >
        <div className="space-y-8">
          <div className="intro-line">
            <h1 className="text-4xl font-bold tracking-tight">
              Andrey Ryzhov
            </h1>
          </div>
          
          <div className="intro-line">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Веб-разработчик, создающий современные цифровые решения с фокусом на качество и результат
            </p>
          </div>

          <div className="intro-line">
            <Button
              size="lg"
              onClick={handleEnter}
              disabled={isAnimatingOut}
              className="min-w-[200px]"
              data-testid="button-enter"
            >
              Перейти
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
