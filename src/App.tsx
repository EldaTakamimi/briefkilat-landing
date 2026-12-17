import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AtmosphericBackdrop } from './components/AtmosphericBackdrop';
import { BentoFeaturesSection } from './components/BentoFeaturesSection';
import { CommandMenuModal } from './components/CommandMenuModal';
import { HeroSection } from './components/HeroSection';
import { KineticMarqueeStrip } from './components/KineticMarqueeStrip';
import { LandingNavbar } from './components/LandingNavbar';
import { LiveSimulationSection } from './components/LiveSimulationSection';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { TeamFooterSection } from './components/TeamFooterSection';
import { WorkflowSection } from './components/WorkflowSection';
import { LanguageProvider } from './i18n/translations';

export function App() {
  const [commandMenuOpen, setCommandMenuOpen] = useState(false);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandMenuOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="relative min-h-screen bg-[#08090A] text-[#F7F8F8] selection:bg-[#5E6AD2]/35 selection:text-white">
          <AtmosphericBackdrop />

          <div className="relative z-10 flex min-h-screen flex-col">
            <LandingNavbar />

            <main className="flex-1">
              <HeroSection />
              <KineticMarqueeStrip />
              <ProblemSolutionSection />
              <LiveSimulationSection />
              <BentoFeaturesSection />
              <WorkflowSection />
            </main>

            <TeamFooterSection onOpenCommandMenu={() => setCommandMenuOpen(true)} />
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
