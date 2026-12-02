/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { CommandMenuModal } from './components/CommandMenuModal';
import { ExecutiveTeamFooter } from './components/ExecutiveTeamFooter';
import { HeroStageSection } from './components/HeroStageSection';
import { Navbar } from './components/Navbar';
import { SpotlightBentoSection } from './components/SpotlightBentoSection';
import { WorkflowComparisonSection } from './components/WorkflowComparisonSection';
import { SimStageIndex } from './data/briefkilatData';

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeStage, setActiveStage] = useState<SimStageIndex>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Global ⌘K / Ctrl+K shortcut to open Command Menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Autonomous 4-Stage Hero App Simulation Loop (~3.5s per stage)
  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = window.setInterval(() => {
      setActiveStage((prev) => ((prev + 1) % 4) as SimStageIndex);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  const handleSelectStageManual = useCallback((stage: SimStageIndex) => {
    setIsAutoPlaying(false);
    setActiveStage(stage);
  }, []);

  const handleToggleAutoPlay = useCallback((force?: boolean) => {
    if (typeof force === 'boolean') {
      setIsAutoPlaying(force);
      return;
    }
    setIsAutoPlaying((prev) => !prev);
  }, []);

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F7F8F8]">
      <Navbar onOpenCommandMenu={() => setCommandOpen(true)} />

      <main>
        <HeroStageSection
          activeStage={activeStage}
          onSelectStage={handleSelectStageManual}
          isAutoPlaying={isAutoPlaying}
          onToggleAutoPlay={handleToggleAutoPlay}
        />
        <SpotlightBentoSection />
        <WorkflowComparisonSection />
      </main>

      <ExecutiveTeamFooter />

      <CommandMenuModal
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onJumpToStage={handleSelectStageManual}
      />
    </div>
  );
}
