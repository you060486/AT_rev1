import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function Header() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);
      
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
      className="fixed top-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 w-[calc(100%-32px)] max-w-4xl"
      data-testid="header-main"
    >
      <div
        className={`
          px-4 sm:px-6 py-3 rounded-full backdrop-blur-xl border shadow-lg transition-all duration-300
          ${scrolled 
            ? 'bg-background/80 border-border/50' 
            : 'bg-white/10 border-white/20'
          }
        `}
      >
        <nav className="flex items-center justify-between w-full gap-3 sm:gap-6">
          <div className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex-shrink-0">
            AR
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => scrollToSection('portfolio')}
              className="text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-full hover-elevate active-elevate-2 transition-all whitespace-nowrap"
              data-testid="nav-portfolio"
            >
              Работы
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-full hover-elevate active-elevate-2 transition-all whitespace-nowrap"
              data-testid="nav-about"
            >
              О себе
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-all whitespace-nowrap"
              data-testid="nav-contact"
            >
              Контакты
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
