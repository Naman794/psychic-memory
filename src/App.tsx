/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import ReelsGrid from './components/ReelsGrid';
import ServiceSection from './components/ServiceSection';
import InsightSection from './components/InsightSection';
import OurWorkSection from './components/OurWorkSection';
import TeamSection from './components/TeamSection';
import Stats from './components/Stats';
import CreatorsSection from './components/CreatorsSection';
import Footer from './components/Footer';
import SlideSection from './components/SlideSection';

export default function App() {
  return (
    <div className="min-h-screen font-sans text-slate-900 bg-white selection:bg-brand-primary/30 selection:text-brand-dark overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <SlideSection delay={0.1}>
          <Marquee />
        </SlideSection>
        <SlideSection>
          <ReelsGrid />
        </SlideSection>
        <SlideSection>
          <ServiceSection />
        </SlideSection>
        <SlideSection>
          <InsightSection />
        </SlideSection>
        <SlideSection>
          <OurWorkSection />
        </SlideSection>
        <SlideSection>
          <TeamSection />
        </SlideSection>
        <SlideSection>
          <Stats />
        </SlideSection>
        <SlideSection>
          <CreatorsSection />
        </SlideSection>
      </main>
      <SlideSection>
        <Footer />
      </SlideSection>
    </div>
  );
}
