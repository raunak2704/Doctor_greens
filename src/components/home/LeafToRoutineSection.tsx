import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Container } from '../ui/Container';
import moringaTreeImg from '../../assets/images/moringa-tree.jpg';
import moringaLeavesImg from '../../assets/images/moringa-leaves.jpg';
import moringaBottleImg from '../../assets/images/moringa-tablets-1.jpg';

const optionalStoryVideos = import.meta.glob('../../assets/videos/story.mp4', {
  eager: true,
  import: 'default',
}) as Record<string, string>;
const STORY_VIDEO_SRC = Object.values(optionalStoryVideos)[0] ?? null;

interface StoryScene {
  readonly id: string;
  readonly step: string;
  readonly label: string;
  readonly caption: string;
  readonly credit: string;
  readonly src: string;
  readonly alt: string;
  readonly variant: 'cover' | 'bottleContain';
  readonly kenBurnsFrom: string;
  readonly kenBurnsTo: string;
}

const STORY_SCENES: readonly StoryScene[] = [
  {
    id: 'tree',
    step: '01',
    label: 'Leaves on the tree',
    caption: 'Moringa oleifera (Sahjan) trees growing outdoors in warm sunlight.',
    credit: 'Photo: Crops for the Future, CC BY-SA 3.0, Wikimedia Commons',
    src: moringaTreeImg,
    alt: 'Moringa oleifera (Sahjan) trees with green compound foliage',
    variant: 'cover',
    kenBurnsFrom: 'scale(1) translate3d(0%, 0%, 0)',
    kenBurnsTo: 'scale(1.08) translate3d(-1.5%, -1%, 0)',
  },
  {
    id: 'leaves',
    step: '02',
    label: 'Close-up of fresh leaves',
    caption: 'Delicate oval green leaflets packed densely along compound stems.',
    credit: 'Photo: Salil Kumar Mukherjee, CC BY-SA 4.0, Wikimedia Commons',
    src: moringaLeavesImg,
    alt: 'Close-up of fresh green Moringa oleifera compound leaves',
    variant: 'cover',
    kenBurnsFrom: 'scale(1.01) translate3d(-1.5%, 0.5%, 0)',
    kenBurnsTo: 'scale(1.09) translate3d(1.5%, -1%, 0)',
  },
  {
    id: 'bottle',
    step: '03',
    label: 'Our real bottle & tablets',
    caption: '60 pre-measured 1000mg leaf extract tablets ready for a daily two-tablet routine.',
    credit: 'Product photo: Doctor Greens (doctorgreens.in)',
    src: moringaBottleImg,
    alt: 'Doctor Greens Moringa Tablets 60-tablet bottle with compressed green tablets and fresh leaves',
    variant: 'bottleContain',
    kenBurnsFrom: 'scale(1) translate3d(0%, 0%, 0)',
    kenBurnsTo: 'scale(1.06) translate3d(0%, -0.8%, 0)',
  },
];

const SCENE_DURATION_MS = 4200;

export const LeafToRoutineSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [userPlaying, setUserPlaying] = useState(true);
  const [isInView, setIsInView] = useState(false);

  // Observe section visibility so motion & autoplay run only while in view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isPlaying = !prefersReducedMotion && userPlaying && isInView;

  useEffect(() => {
    if (!isPlaying || STORY_VIDEO_SRC) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STORY_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeScene = STORY_SCENES[activeIndex] ?? STORY_SCENES[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + STORY_SCENES.length) % STORY_SCENES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % STORY_SCENES.length);
  };

  const togglePlayback = () => {
    if (prefersReducedMotion) return;
    setUserPlaying((prev) => !prev);
  };

  return (
    <section
      ref={sectionRef}
      id="from-leaf-to-routine"
      aria-labelledby="leaf-to-routine-heading"
      className="py-10 sm:py-12 lg:py-14 bg-forest text-cream border-b border-forest-light"
    >
      <Container width="wide">
        <div className="grid grid-cols-1 lg:grid-cols-[44%_minmax(0,1fr)] gap-6 sm:gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* Right on Desktop (56%), Top on Mobile/Tablet (<1024px): 4:3 Rounded Frame */}
          <div className="order-first lg:order-last w-full">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-forest-dark border border-forest-light/60 shadow-card">
              {STORY_VIDEO_SRC ? (
                <video
                  src={STORY_VIDEO_SRC}
                  poster={moringaLeavesImg}
                  muted
                  playsInline
                  controls
                  autoPlay={!prefersReducedMotion}
                  loop
                  className="w-full h-full object-cover"
                />
              ) : (
                STORY_SCENES.map((scene, idx) => {
                  const isActive = idx === activeIndex;
                  const isBottleContain = scene.variant === 'bottleContain';

                  return (
                    <motion.div
                      key={scene.id}
                      aria-hidden={!isActive}
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.85,
                        ease: 'easeInOut',
                      }}
                      className={`absolute inset-0 w-full h-full ${
                        isActive ? 'z-10 pointer-events-auto' : 'z-0 pointer-events-none'
                      }`}
                    >
                      {isBottleContain ? (
                        <div className="relative w-full h-full flex items-center justify-center bg-[#2A1D15]">
                          <img
                            src={scene.src}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-35 scale-110"
                          />
                          <motion.img
                            key={`${scene.id}-${activeIndex}-${isInView}`}
                            src={scene.src}
                            alt={scene.alt}
                            initial={
                              prefersReducedMotion
                                ? { transform: 'scale(1)' }
                                : { transform: scene.kenBurnsFrom }
                            }
                            animate={
                              prefersReducedMotion || !isActive || !isPlaying
                                ? { transform: 'scale(1)' }
                                : { transform: scene.kenBurnsTo }
                            }
                            transition={{
                              duration: prefersReducedMotion ? 0 : 4.4,
                              ease: 'easeOut',
                            }}
                            className="relative z-10 h-full w-auto max-w-full object-contain will-change-transform py-3 sm:py-4"
                          />
                        </div>
                      ) : (
                        <motion.img
                          key={`${scene.id}-${activeIndex}-${isInView}`}
                          src={scene.src}
                          alt={scene.alt}
                          initial={
                            prefersReducedMotion
                              ? { transform: 'scale(1)' }
                              : { transform: scene.kenBurnsFrom }
                          }
                          animate={
                            prefersReducedMotion || !isActive || !isPlaying
                              ? { transform: 'scale(1)' }
                              : { transform: scene.kenBurnsTo }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 4.4,
                            ease: 'easeOut',
                          }}
                          className="w-full h-full object-cover object-center will-change-transform"
                        />
                      )}
                    </motion.div>
                  );
                })
              )}
            </div>

            {!STORY_VIDEO_SRC && (
              <p aria-live="polite" className="font-sans text-[13px] text-cream/80 mt-2.5 m-0">
                {activeScene.credit}
              </p>
            )}
          </div>

          {/* Left on Desktop (~44%), Stacked Below Media on <1024px: Eyebrow, Heading, Steps, Controls */}
          <div className="order-last lg:order-first flex flex-col items-start">
            <span className="font-label text-sage text-xs uppercase tracking-widest block mb-2">
              Real Botanical Story
            </span>
            <h2
              id="leaf-to-routine-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-white tracking-tight leading-[1.12] mb-5"
            >
              From Leaf to Daily Routine
            </h2>

            {!STORY_VIDEO_SRC && (
              <>
                <div
                  className="w-full flex flex-col gap-2.5"
                  role="tablist"
                  aria-label="Story scenes"
                >
                  {STORY_SCENES.map((scene, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveIndex(idx)}
                        className={`w-full text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-forest-dark border-sage text-white shadow-xs'
                            : 'bg-forest-dark/30 border-forest-light/70 text-cream/80 hover:text-white hover:border-cream/40'
                        }`}
                      >
                        <div className="flex items-baseline gap-2.5 mb-0.5">
                          <span
                            className={`font-mono text-xs font-bold shrink-0 ${
                              isSelected ? 'text-sage' : 'text-sage/75'
                            }`}
                          >
                            {scene.step}
                          </span>
                          <span className="font-serif text-lg sm:text-xl font-bold leading-snug">
                            {scene.label}
                          </span>
                        </div>
                        <p
                          className={`font-sans text-sm leading-snug pl-6 m-0 ${
                            isSelected ? 'text-cream/90' : 'text-cream/70'
                          }`}
                        >
                          {scene.caption}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Controls directly below step list */}
                <div
                  className="flex items-center gap-2.5 mt-5"
                  role="group"
                  aria-label="Story playback controls"
                >
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous scene"
                    className="w-10 h-10 rounded-full border border-cream/25 bg-forest-dark/60 text-cream hover:bg-sage hover:text-forest hover:border-sage transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>

                  {!prefersReducedMotion && (
                    <button
                      type="button"
                      onClick={togglePlayback}
                      aria-label={userPlaying ? 'Pause story slideshow' : 'Play story slideshow'}
                      aria-pressed={userPlaying}
                      className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-cream/25 bg-forest-dark/60 text-sm font-semibold text-cream hover:bg-sage hover:text-forest hover:border-sage transition-colors cursor-pointer"
                    >
                      {userPlaying ? (
                        <>
                          <Pause className="w-4 h-4" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" aria-hidden="true" />
                          <span>Play</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next scene"
                    className="w-10 h-10 rounded-full border border-cream/25 bg-forest-dark/60 text-cream hover:bg-sage hover:text-forest hover:border-sage transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};
