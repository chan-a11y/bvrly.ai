'use client';

import { cn } from '@/lib/utils';

type FallingPatternProps = React.ComponentProps<'div'> & {
    color?: string;
    backgroundColor?: string;
    duration?: number;
    density?: number;
};

export function FallingPattern({
    color = 'var(--primary)',
    backgroundColor = 'var(--background)',
    duration = 150,
    density = 1,
    className,
}: FallingPatternProps) {
    const patterns = [
        `radial-gradient(4px 100px at 0px 235px, ${color}, transparent)`,
        `radial-gradient(4px 100px at 300px 235px, ${color}, transparent)`,
        `radial-gradient(1.5px 1.5px at 150px 117.5px, ${color} 100%, transparent 150%)`,
        `radial-gradient(4px 100px at 0px 252px, ${color}, transparent)`,
        `radial-gradient(4px 100px at 300px 252px, ${color}, transparent)`,
        `radial-gradient(1.5px 1.5px at 150px 126px, ${color} 100%, transparent 150%)`,
        `radial-gradient(4px 100px at 0px 150px, ${color}, transparent)`,
        `radial-gradient(4px 100px at 300px 150px, ${color}, transparent)`,
        `radial-gradient(1.5px 1.5px at 150px 75px, ${color} 100%, transparent 150%)`,
        `radial-gradient(4px 100px at 0px 253px, ${color}, transparent)`,
        `radial-gradient(4px 100px at 300px 253px, ${color}, transparent)`,
        `radial-gradient(1.5px 1.5px at 150px 126.5px, ${color} 100%, transparent 150%)`,
        `radial-gradient(4px 100px at 0px 204px, ${color}, transparent)`,
        `radial-gradient(4px 100px at 300px 204px, ${color}, transparent)`,
        `radial-gradient(1.5px 1.5px at 150px 102px, ${color} 100%, transparent 150%)`,
        `radial-gradient(4px 100px at 0px 134px, ${color}, transparent)`,
        `radial-gradient(4px 100px at 300px 134px, ${color}, transparent)`,
        `radial-gradient(1.5px 1.5px at 150px 67px, ${color} 100%, transparent 150%)`,
        `radial-gradient(4px 100px at 0px 179px, ${color}, transparent)`,
        `radial-gradient(4px 100px at 300px 179px, ${color}, transparent)`,
        `radial-gradient(1.5px 1.5px at 150px 89.5px, ${color} 100%, transparent 150%)`,
        `radial-gradient(4px 100px at 0px 299px, ${color}, transparent)`,
        `radial-gradient(4px 100px at 300px 299px, ${color}, transparent)`,
        `radial-gradient(1.5px 1.5px at 150px 149.5px, ${color} 100%, transparent 150%)`,
        `radial-gradient(4px 100px at 0px 215px, ${color}, transparent)`,
        `radial-gradient(4px 100px at 300px 215px, ${color}, transparent)`,
        `radial-gradient(1.5px 1.5px at 150px 107.5px, ${color} 100%, transparent 150%)`,
        `radial-gradient(4px 100px at 0px 281px, ${color}, transparent)`,
        `radial-gradient(4px 100px at 300px 281px, ${color}, transparent)`,
        `radial-gradient(1.5px 1.5px at 150px 140.5px, ${color} 100%, transparent 150%)`,
        `radial-gradient(4px 100px at 0px 158px, ${color}, transparent)`,
        `radial-gradient(4px 100px at 300px 158px, ${color}, transparent)`,
        `radial-gradient(1.5px 1.5px at 150px 79px, ${color} 100%, transparent 150%)`,
        `radial-gradient(4px 100px at 0px 210px, ${color}, transparent)`,
        `radial-gradient(4px 100px at 300px 210px, ${color}, transparent)`,
        `radial-gradient(1.5px 1.5px at 150px 105px, ${color} 100%, transparent 150%)`,
    ].join(', ');

    const backgroundSizes = [
        '300px 235px', '300px 235px', '300px 235px',
        '300px 252px', '300px 252px', '300px 252px',
        '300px 150px', '300px 150px', '300px 150px',
        '300px 253px', '300px 253px', '300px 253px',
        '300px 204px', '300px 204px', '300px 204px',
        '300px 134px', '300px 134px', '300px 134px',
        '300px 179px', '300px 179px', '300px 179px',
        '300px 299px', '300px 299px', '300px 299px',
        '300px 215px', '300px 215px', '300px 215px',
        '300px 281px', '300px 281px', '300px 281px',
        '300px 158px', '300px 158px', '300px 158px',
        '300px 210px', '300px 210px', '300px 210px',
    ].join(', ');

    return (
        <div className={cn('relative overflow-hidden', className)}>
            {/* Animated falling lines & dots */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundColor,
                    backgroundImage: patterns,
                    backgroundSize: backgroundSizes,
                    backgroundRepeat: 'repeat',
                    animationName: 'falling-pattern',
                    animationDuration: `${duration}s`,
                    animationTimingFunction: 'linear',
                    animationIterationCount: 'infinite',
                }}
            />

            {/* Dot-grid overlay to create the punched-hole look */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `radial-gradient(circle, transparent 2.5px, ${backgroundColor} 2.5px)`,
                    backgroundSize: `${8 * density}px ${8 * density}px`,
                    opacity: 0.75,
                }}
            />
        </div>
    );
}
