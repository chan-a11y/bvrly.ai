'use client';

import { RefObject, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
    maxTilt?: number;
    rotate?: number;
    scale?: number;
    /** 마우스 추적을 self 대신 외부 컨테이너에서 */
    trackRef?: RefObject<HTMLElement | null>;
}

export function TiltCard({
    children,
    className,
    maxTilt = 12,
    rotate = 0,
    scale = 1,
    trackRef,
}: TiltCardProps) {
    const selfRef = useRef<HTMLDivElement>(null);

    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);

    const springConfig = { stiffness: 150, damping: 20, mass: 0.5 };
    const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [maxTilt, -maxTilt]), springConfig);
    const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-maxTilt, maxTilt]), springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        const el = (trackRef?.current ?? selfRef.current);
        if (!el) return;
        const { left, top, width, height } = el.getBoundingClientRect();
        rawX.set((e.clientX - left) / width - 0.5);
        rawY.set((e.clientY - top) / height - 0.5);
    };

    const handleMouseLeave = () => {
        rawX.set(0);
        rawY.set(0);
    };

    return (
        <motion.div
            ref={selfRef}
            style={{
                rotateX,
                rotateY,
                rotate,
                scale,
                transformStyle: 'preserve-3d',
                transformPerspective: 800,
            }}
            className={cn('cursor-default', className)}
        >
            {children}
        </motion.div>
    );
}

export { type TiltCardProps };
export function useTiltHandlers(maxTilt = 12) {
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);

    const springConfig = { stiffness: 150, damping: 20, mass: 0.5 };
    const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [maxTilt, -maxTilt]), springConfig);
    const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-maxTilt, maxTilt]), springConfig);

    const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        const el = e.currentTarget;
        const { left, top, width, height } = el.getBoundingClientRect();
        rawX.set((e.clientX - left) / width - 0.5);
        rawY.set((e.clientY - top) / height - 0.5);
    };

    const onMouseLeave = () => {
        rawX.set(0);
        rawY.set(0);
    };

    return { rotateX, rotateY, onMouseMove, onMouseLeave };
}
