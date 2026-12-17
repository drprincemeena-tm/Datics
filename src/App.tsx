import { useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectScopeOption } from './data/consultancyData';

export default function App() {
  const [selectedScope, setSelectedScope] = useState<ProjectScopeOption>('Data Engineering & BI');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const scrollToServices = () => {
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (scope: ProjectScopeOption) => {
    setSelectedScope(scope);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#060D1A] text-slate-100">
      <Navbar onBookConsultation={scrollToContact} />

      <main>
        <HeroSection
          onBookConsultation={scrollToContact}
          onExploreServices={scrollToServices}
        />

        <ServicesSection onSelectService={handleSelectService} />

        <AboutSection />

        <ProcessSection />

        <ContactSection
          selectedScope={selectedScope}
          onScopeChange={setSelectedScope}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer />
    </div>
  );
}
