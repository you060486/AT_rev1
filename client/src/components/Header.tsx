import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function Header() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (headerRef.current) {
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          gsap.to(headerRef.current, {
            y: -100,
            duration: 0.3,
            ease: 'power2.out'
          });
        } else {
          gsap.to(headerRef.current, {
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
          });
        }
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-sm border-b border-border"
      data-testid="header-main"
    >
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <div className="text-xl font-bold tracking-tight">
          AR
        </div>

        <nav className="flex items-center gap-8">
          <button
            onClick={() => scrollToSection('portfolio')}
            className="text-sm uppercase tracking-wide hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-colors"
            data-testid="nav-portfolio"
          >
            Работы
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="text-sm uppercase tracking-wide hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-colors"
            data-testid="nav-about"
          >
            О себе
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-sm uppercase tracking-wide hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-colors"
            data-testid="nav-contact"
          >
            Контакты
          </button>
        </nav>
      </div>
    </header>
  );
}
