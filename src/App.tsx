import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './i18n/translations';
import { AtmosphericBackdrop } from './components/AtmosphericBackdrop';
import { LandingNavbar } from './components/LandingNavbar';
import { HeroSection } from './components/HeroSection';
import { KineticMarqueeStrip } from './components/KineticMarqueeStrip';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { LiveSimulationSection } from './components/LiveSimulationSection';
import { BentoFeaturesSection } from './components/BentoFeaturesSection';
import { WorkflowSection } from './components/WorkflowSection';
import { TeamFooterSection } from './components/TeamFooterSection';
import { CommandMenuModal } from './components/CommandMenuModal';

export function App() {
  const [commandMenuOpen, setCommandMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandMenuOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="relative min-h-screen overflow-x-clip bg-[#08090A] text-[#F7F8F8]">
          <AtmosphericBackdrop />
          <div className="relative z-10">
            <LandingNavbar />
            <main>
              <HeroSection onOpenCommandMenu={() => setCommandMenuOpen(true)} />
              <KineticMarqueeStrip />
              <ProblemSolutionSection />
              <LiveSimulationSection />
              <BentoFeaturesSection />
              <WorkflowSection />
              <TeamFooterSection onOpenCommandMenu={() => setCommandMenuOpen(true)} />
            </main>
          </div>
          <CommandMenuModal
            open={commandMenuOpen}
            onClose={() => setCommandMenuOpen(false)}
          />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
