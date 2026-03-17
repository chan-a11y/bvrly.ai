import { Iphone } from '@/components/ui/iphone';
import { InteractiveHoverButton } from '@/components/ui/interactive-hover-button';
import { CyclingWord } from '@/components/ui/cycling-word';
import { FallingPattern } from '@/components/ui/falling-pattern';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <FallingPattern className="fixed inset-0 z-0 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,var(--background))]" />
      {/* Announcement bar */}
      <div className="relative z-10 px-10 pt-7">
        <Link
          href="#"
          className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-gray-700 transition-colors"
        >
          We&apos;re hiring.{' '}
          <span className="font-semibold text-gray-800">Join our team</span>
          <span className="text-gray-500 text-xs">›</span>
        </Link>
      </div>

      {/* Hero */}
      <main className="relative z-10 flex min-h-[calc(100vh-56px)] items-center px-10 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-20">
          {/* Left column */}
          <div className="flex flex-col gap-7 max-w-[460px]">
            {/* Heading */}
            <h1 className="text-[2.6rem] md:text-5xl font-extrabold leading-[1.15] tracking-[-0.02em] text-gray-900">
              Your AI characters.{' '}
              <CyclingWord words={['Alive.', 'Fun.', 'Care.', 'React.', 'Play.']} />
            </h1>

            {/* CTA */}
            <div className="pt-1">
              <InteractiveHoverButton>Download Mel for iOS</InteractiveHoverButton>
            </div>
          </div>

          {/* Right column — iPhone mockup */}
          <div className="relative w-[220px] md:w-[280px] shrink-0" style={{ transform: 'rotate(2deg) scale(0.8)' }}>
            <div
              className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[360px] h-[280px] rounded-full opacity-50 blur-3xl"
              style={{
                background:
                  'radial-gradient(ellipse at center, #f9c5d1 0%, #e8c8f0 50%, #c8d8f8 100%)',
              }}
            />
            <Iphone videoSrc="/videos/demo.mp4" />
          </div>
        </div>
      </main>
    </div>
  );
}
