import { useState } from 'react';
import IntroOverlay from '@/components/IntroOverlay';
import Header from '@/components/Header';
import ScrollProgress from '@/components/ScrollProgress';
import HeroSection from '@/components/HeroSection';
import PortfolioSection from '@/components/PortfolioSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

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

      <Footer />
    </div>
  );
}
