import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import {
  CTASection,
  FeaturesSection,
  HeroSection,
  TechStackSection,
} from '@/features/home';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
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
