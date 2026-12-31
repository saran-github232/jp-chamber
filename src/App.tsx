import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PracticeAreasSection } from './components/PracticeAreasSection';
import { ApproachSection } from './components/ApproachSection';
import { GallerySection } from './components/GallerySection';
import { ListingReviewsSection } from './components/ListingReviewsSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection, Footer } from './components/FaqFooter';
import { QuickActions } from './components/QuickActions';

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

export function App() {
  const [selectedService, setSelectedService] = useState<{ title: string; nonce: number }>({
    title: '',
    nonce: 0,
  });

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setSelectedService({ title: serviceTitle, nonce: Date.now() });
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  return (
    <div className="relative min-h-[100dvh] bg-parchment text-ink overflow-x-clip">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar onNavigate={handleNavigate} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection onEnquire={() => handleNavigate('contact')} />
        <PracticeAreasSection onSelectService={handleSelectService} />
        <ApproachSection />
        <GallerySection onEnquire={() => handleNavigate('contact')} />
        <ListingReviewsSection />
        <ContactSection
          selectedService={selectedService.title}
          selectedNonce={selectedService.nonce}
        />
        <FaqSection />
      </main>

      <Footer onNavigate={handleNavigate} />
      <QuickActions />
    </div>
  );
}

export default App;
