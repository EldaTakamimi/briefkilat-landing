/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ClosingCtaSection } from './components/ClosingCtaSection';
import { FeaturesSection } from './components/FeaturesSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { ProblemAudienceSection } from './components/ProblemAudienceSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemAudienceSection />
        <FeaturesSection />
        <HowItWorksSection />
        <ClosingCtaSection />
      </main>
      <FooterSection />
    </div>
  );
}
