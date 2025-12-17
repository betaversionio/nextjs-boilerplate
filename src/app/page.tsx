import { Footer } from '@/components/layout/footer';
import { Navigation } from '@/components/layout/navigation';
import { CTASection } from '@/components/sections/cta-section';
import { FeaturesSection } from '@/components/sections/features-section';
import { HeroSection } from '@/components/sections/hero-section';
import { TechStackSection } from '@/components/sections/tech-stack-section';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <FeaturesSection />
        <TechStackSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
