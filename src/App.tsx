import { OpenSource } from './components/OpenSource';
import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { FeaturedWorkSection } from './components/FeaturedWorkSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MoreBuildsSection } from './components/MoreBuildsSection';
import { NowSection } from './components/NowSection';
import { ProjectModal, type InspectableItem } from './components/ProjectModal';
import { SkillsSection } from './components/SkillsSection';
import { TimelineSection } from './components/TimelineSection';
import { VenturesSection } from './components/VenturesSection';

export default function App() {
  const [inspectedItem, setInspectedItem] = useState<InspectableItem | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#07060b] text-slate-300 font-sans antialiased selection:bg-[#8b5cf6] selection:text-white overflow-x-hidden">
      {/* Global Engineering Grid & Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-grid pointer-events-none z-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-[#8b5cf6]/10 rounded-full blur-[140px] pointer-events-none z-0"
      />

      <div className="relative z-10">
        <Header onOpenContactModal={() => setContactModalOpen(true)} />

        <main>
          <HeroSection onOpenContactModal={() => setContactModalOpen(true)} />
          <OpenSource />
          <AboutSection />
          <ExpertiseSection />
          <FeaturedWorkSection
            onSelectProject={(project) =>
              setInspectedItem({ kind: 'project', data: project })
            }
          />
          <MoreBuildsSection
            onSelectBuild={(build) => setInspectedItem({ kind: 'build', data: build })}
          />
          <VenturesSection />
          <SkillsSection />
          <TimelineSection />
          <NowSection />
          <ContactSection
            modalOpen={contactModalOpen}
            onOpenModal={() => setContactModalOpen(true)}
            onCloseModal={() => setContactModalOpen(false)}
          />
        </main>

        <Footer />
      </div>

      <ProjectModal
        item={inspectedItem}
        onClose={() => setInspectedItem(null)}
      />
    </div>
  );
}
