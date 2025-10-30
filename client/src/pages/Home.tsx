import { useState } from 'react';
import IntroOverlay from '@/components/IntroOverlay';
import Header from '@/components/Header';
import ScrollProgress from '@/components/ScrollProgress';
import HeroSection from '@/components/HeroSection';
import PortfolioSection from '@/components/PortfolioSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="relative">
      {showIntro && (
        <IntroOverlay onComplete={() => setShowIntro(false)} />
      )}
      
      <ScrollProgress />
      <Header />
      
      <main>
        <HeroSection />
        <PortfolioSection />
        <AboutSection />
        <ContactSection />
      </main>

      <footer className="py-12 px-8 border-t border-border">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Andrey Ryzhov. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
}
