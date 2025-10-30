import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 });

      if (nameRef.current) {
        const chars = nameRef.current.textContent?.split('') || [];
        nameRef.current.innerHTML = chars
          .map((char) => `<span class="inline-block">${char === ' ' ? '&nbsp;' : char}</span>`)
          .join('');

        tl.from(nameRef.current.children, {
          opacity: 0,
          y: 100,
          rotationX: -90,
          stagger: 0.03,
          duration: 0.8,
          ease: 'back.out(1.7)'
        });
      }

      tl.from(taglineRef.current, {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out'
      }, '-=0.4');

      tl.from('.scroll-indicator', {
        opacity: 0,
        y: -20,
        duration: 0.8,
        ease: 'power2.out'
      }, '-=0.5');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="min-h-screen flex flex-col items-center justify-center px-8 relative"
      data-testid="hero-section"
    >
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <h1
          ref={nameRef}
          className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter"
          data-testid="hero-name"
        >
          Andrey Ryzhov
        </h1>

        <p
          ref={taglineRef}
          className="text-xl md:text-2xl lg:text-3xl font-accent font-medium text-muted-foreground max-w-3xl mx-auto"
          data-testid="hero-tagline"
        >
          Ценность доказывается делом, а не словом
        </p>
      </div>

      <div className="scroll-indicator absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-sm uppercase tracking-wide text-muted-foreground">Scroll</span>
        <ChevronDown className="w-6 h-6 text-muted-foreground animate-bounce" />
      </div>
    </section>
  );
}
