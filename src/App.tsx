import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { DemoTokenSection } from './components/DemoTokenSection';
import { AboutMissionSection } from './components/AboutMissionSection';
import { TargetUsersSection } from './components/TargetUsersSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F1] text-[#2D3D3A]">
      <Navbar onNavigate={scrollToSection} />
      <main className="flex-1">
        <HeroSection
          onGetStarted={() => scrollToSection('demo')}
          onExploreServices={() => scrollToSection('services')}
        />
        <ServicesSection onOpenDemo={() => scrollToSection('demo')} />
        <HowItWorksSection />
        <DemoTokenSection />
        <AboutMissionSection />
        <TargetUsersSection />
        <ContactSection />
      </main>
      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
