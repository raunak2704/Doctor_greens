import React from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { useSupportsHoverTilt } from '../../hooks';

export interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTiltDeg?: number;
  enableSheen?: boolean;
  enableLayeredDepth?: boolean;
  gentleFloatOnTouch?: boolean;
  externalX?: MotionValue<number>;
  externalY?: MotionValue<number>;
}

/**
 * Subtle layered 3D tilt wrapper for desktop mouse pointers using only CSS 3D transforms & opacity.
 * Disabled on touch/coarse pointers and completely inert when prefers-reduced-motion is enabled.
 */
export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  maxTiltDeg = 7.5,
  enableSheen = true,
  enableLayeredDepth = true,
  gentleFloatOnTouch = true,
  externalX,
  externalY,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const canHoverTilt = useSupportsHoverTilt();
  const clampedTilt = Math.min(8, Math.max(0, maxTiltDeg));

  const internalX = useMotionValue(0);
  const internalY = useMotionValue(0);
  const targetX = externalX ?? internalX;
  const targetY = externalY ?? internalY;

  const isHoveredRaw = useMotionValue(0);
  const sheenOpacity = useSpring(isHoveredRaw, { stiffness: 220, damping: 28 });

  const smoothX = useSpring(targetX, { stiffness: 170, damping: 22, mass: 0.65 });
  const smoothY = useSpring(targetY, { stiffness: 170, damping: 22, mass: 0.65 });

  const rotateY = useTransform(smoothX, [-1, 1], [-clampedTilt, clampedTilt]);
  const rotateX = useTransform(smoothY, [-1, 1], [clampedTilt, -clampedTilt]);

  const shadowX = useTransform(smoothX, [-1, 1], [14, -14]);
  const shadowY = useTransform(smoothY, [-1, 1], [16, -12]);
  const sheenX = useTransform(smoothX, [-1, 1], ['-24%', '24%']);
  const sheenY = useTransform(smoothY, [-1, 1], ['-24%', '24%']);

  const tiltActive = !prefersReducedMotion && canHoverTilt;
  const shouldTouchFloat = !prefersReducedMotion && !canHoverTilt && gentleFloatOnTouch;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tiltActive || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetX.set(Math.max(-1, Math.min(1, nx)));
    targetY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tiltActive || e.pointerType !== 'mouse') return;
    isHoveredRaw.set(0.75);
  };

  const handlePointerLeave = () => {
    targetX.set(0);
    targetY.set(0);
    isHoveredRaw.set(0);
  };

  return (
    <div
      className="relative"
      style={prefersReducedMotion ? undefined : { perspective: 1000 }}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      {/* Dynamic blurred shadow plane behind card — animated purely via transform & opacity */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 -z-10 rounded-2xl bg-forest-dark/22 blur-xl"
          style={
            tiltActive
              ? { x: shadowX, y: shadowY, scale: 0.96 }
              : { y: 10, scale: 0.95, opacity: 0.55 }
          }
          animate={
            shouldTouchFloat
              ? { y: [8, 14, 8], opacity: [0.48, 0.34, 0.48] }
              : undefined
          }
          transition={
            shouldTouchFloat
              ? { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
              : undefined
          }
        />
      )}

      <motion.div
        style={
          tiltActive
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        animate={
          shouldTouchFloat
            ? { y: [0, -6, 0] }
            : undefined
        }
        transition={
          shouldTouchFloat
            ? { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
        className={`relative will-change-transform ${className}`}
      >
        {/* Subtle depth back-plate layer */}
        {enableLayeredDepth && !prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl border border-sage/35 bg-sage-light/30 -z-10"
            style={{ transform: 'translateZ(-14px)' }}
          />
        )}

        {/* Foreground content (bottle photo stays completely unaltered) */}
        <div
          className="relative w-full h-full"
          style={tiltActive ? { transform: 'translateZ(12px)' } : undefined}
        >
          {children}
        </div>

        {/* Soft specular sheen moving with cursor — animated only via transform & opacity */}
        {enableSheen && tiltActive && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl z-10"
            style={{ opacity: sheenOpacity, transform: 'translateZ(20px)' }}
          >
            <motion.div
              className="w-[150%] h-[150%] -top-1/4 -left-1/4 relative"
              style={{
                x: sheenX,
                y: sheenY,
                background:
                  'radial-gradient(circle at center, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 34%, transparent 66%)',
              }}
            />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export interface ParallaxLeafletProps {
  children: React.ReactNode;
  className?: string;
  smoothX: MotionValue<number>;
  smoothY: MotionValue<number>;
  depthPx: number;
  floatRange?: number;
  floatDuration?: number;
  floatDelay?: number;
  desktopRotate?: number;
}

/**
 * Floating SVG moringa leaflet driven purely by GPU transform and opacity.
 */
export const ParallaxLeaflet: React.FC<ParallaxLeafletProps> = ({
  children,
  className = '',
  smoothX,
  smoothY,
  depthPx,
  floatRange = 6,
  floatDuration = 6,
  floatDelay = 0,
  desktopRotate = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const canHoverTilt = useSupportsHoverTilt();

  const px = useTransform(smoothX, [-1, 1], [-depthPx, depthPx]);
  const py = useTransform(smoothY, [-1, 1], [-depthPx * 0.85, depthPx * 0.85]);

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
        style={desktopRotate ? { transform: `rotate(${desktopRotate}deg)` } : undefined}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none will-change-transform ${className}`}
      style={
        canHoverTilt
          ? { x: px, y: py, rotate: desktopRotate }
          : { rotate: desktopRotate }
      }
    >
      <motion.div
        animate={{ y: [-floatRange, floatRange, -floatRange] }}
        transition={{
          duration: floatDuration,
          delay: floatDelay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};
