/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { WorkShowcase } from './components/WorkShowcase';
import { ExpertiseExplorer } from './components/ExpertiseExplorer';
import { MentoringAbout } from './components/MentoringAbout';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-[#F4F4F5]">
        <Header />
        <main>
          <Hero />
          <MarqueeRibbon />
          <WorkShowcase />
          <ExpertiseExplorer />
          <MentoringAbout />
        </main>
        <ContactFooter />
      </div>
    </MotionConfig>
  );
}
