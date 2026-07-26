import { LandingNavbar } from '../../components/layout/LandingNavbar';
import { HeroSection } from './HeroSection';
import { FeaturesSection } from './FeaturesSection';
import { ArchitectureSection } from './ArchitectureSection';
import { TechStackSection } from './TechStackSection';
import { StatsSection } from './StatsSection';
import { CTASection } from './CTASection';
import { FooterSection } from './FooterSection';

export function LandingPage() {
  return (
    <div className="relative min-h-screen bg-bg text-white">
      <LandingNavbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ArchitectureSection />
        <TechStackSection />
        <StatsSection />
        <CTASection />
      </main>
      <FooterSection />
    </div>
  );
}
