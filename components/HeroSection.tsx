'use client';

import { motion } from 'framer-motion';
import { Iphone } from '@/components/ui/iphone';
import { InteractiveHoverButton } from '@/components/ui/interactive-hover-button';
import { CyclingWord } from '@/components/ui/cycling-word';
import { useTiltHandlers } from '@/components/ui/tilt-card';

export function HeroSection() {
    const { rotateX, rotateY, onMouseMove, onMouseLeave } = useTiltHandlers(5);

    return (
        <main
            className="relative z-10 flex min-h-screen items-center px-10 max-w-6xl mx-auto pt-16"
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
        >
            <div className="flex flex-col md:flex-row items-center justify-between w-full gap-20">
                {/* Left column */}
                <div className="flex flex-col gap-7 max-w-[460px]">
                    <h1 className="text-[2.6rem] md:text-5xl font-extrabold leading-[1.15] tracking-[-0.02em] text-gray-900">
                        Your AI characters.{' '}
                        <CyclingWord words={['Alive.', 'Fun.', 'Care.', 'React.', 'Play.']} />
                    </h1>
                    <div className="pt-1">
                        <InteractiveHoverButton>Download Mel for iOS</InteractiveHoverButton>
                    </div>
                </div>

                {/* Right column — iPhone mockup */}
                <motion.div
                    className="relative w-[220px] md:w-[280px] shrink-0"
                    style={{
                        rotateX,
                        rotateY,
                        rotate: 2,
                        scale: 0.8,
                        transformStyle: 'preserve-3d',
                        transformPerspective: 800,
                    }}
                >
                    <div
                        className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[360px] h-[280px] rounded-full opacity-50 blur-3xl"
                        style={{
                            background:
                                'radial-gradient(ellipse at center, #f9c5d1 0%, #e8c8f0 50%, #c8d8f8 100%)',
                        }}
                    />
                    <Iphone videoSrc="/videos/demo.mp4" />
                </motion.div>
            </div>
        </main>
    );
}
