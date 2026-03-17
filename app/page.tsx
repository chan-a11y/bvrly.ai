import { FallingPattern } from '@/components/ui/falling-pattern';
import { HeroSection } from '@/components/HeroSection';
import { Header } from '@/components/Header';
export default function Home() {
  return (
    <div className="relative min-h-screen">
      <FallingPattern className="fixed inset-0 z-0 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,var(--background))]" />
      <Header />
      <HeroSection />
    </div>
  );
}
