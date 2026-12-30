import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ALL_STRENGTHS, STRENGTH_CARDS } from '../data/portfolioData';
import { GradientPillButton } from './GradientPillButton';
import { ResilientImage } from './ResilientImage';
import { Lightbox } from './Lightbox';
import { TypeText, TypewriterSection } from './Typewriter';
import { DottedPattern } from './WhiteBlueArtBackdrop';

gsap.registerPlugin(ScrollTrigger);

export function Explorations() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const leftItems = STRENGTH_CARDS.filter((item) => item.column === 'left');
  const rightItems = STRENGTH_CARDS.filter((item) => item.column === 'right');

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const leftCol = leftColRef.current;
    const rightCol = rightColRef.current;
    if (!section || !content) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        pin: content,
        pinSpacing: false,
      });

      if (!prefersReduced && leftCol && rightCol) {
        gsap.fromTo(
          leftCol,
          { y: 80 },
          {
            y: -160,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          rightCol,
          { y: 180 },
          {
            y: -100,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      const rafId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => window.cancelAnimationFrame(rafId);
    });

    return () => mm.revert();
  }, []);

  const openLightboxById = (id: string) => {
    const idx = STRENGTH_CARDS.findIndex((item) => item.id === id);
    if (idx >= 0) setLightboxIndex(idx);
  };

  return (
    <section
      ref={sectionRef}
      id="explorations"
      className="relative z-10 md:min-h-[300vh] overflow-x-clip scroll-mt-20 bg-[linear-gradient(180deg,#EEF5FF_0%,#FFFFFF_45%,#DCEAFF_100%)]"
    >
      {/* Subtle dotted corner decorations */}
      <div className="pointer-events-none hidden lg:block absolute top-14 left-10 opacity-65">
        <DottedPattern cols={5} rows={4} gap={18} radius={2.2} />
      </div>

      {/* Mobile Layout (< md) */}
      <div className="md:hidden px-5 sm:px-6 py-16">
        <TypewriterSection className="flex flex-col items-center text-center space-y-4 max-w-lg mx-auto mb-10">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="w-6 h-[1.5px] bg-[#0866F5]/70 rounded-full" />
            <TypeText
              order={0}
              text="My Strengths"
              align="center"
              className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.24em]"
              inline
            />
            <span aria-hidden="true" className="w-6 h-[1.5px] bg-[#0866F5]/70 rounded-full" />
          </div>

          <TypeText
            as="h2"
            order={1}
            align="center"
            cursorSize="lg"
            segments={[
              { text: 'Personal ', className: 'text-[#071B45]' },
              { text: 'strengths', className: 'font-display italic text-[#0866F5]' },
            ]}
            className="text-3xl sm:text-4xl font-display font-semibold tracking-tight leading-[1.08]"
          />

          <TypeText
            as="p"
            order={2}
            align="center"
            text={ALL_STRENGTHS.join(' · ')}
            className="text-sm text-[#314670] leading-relaxed"
          />

          <div className="pt-2">
            <GradientPillButton
              to="/resume"
              variant="outline"
              innerClassName="px-6 py-3 text-sm min-h-[44px]"
            >
              <TypeText order={3} speed={22} text="View Profile" inline />
              <ArrowUpRight className="h-4 w-4" />
            </GradientPillButton>
          </div>
        </TypewriterSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
          {STRENGTH_CARDS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => openLightboxById(item.id)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: idx * 0.05 }}
              viewport={{ once: true, amount: 'some' }}
              aria-label={`Inspect ${item.title}`}
              className="group relative aspect-[4/3] sm:aspect-square w-full rounded-3xl overflow-hidden border-[3px] border-white bg-[#EEF5FF] shadow-[0_14px_34px_rgba(8,102,245,0.14)] text-left cursor-pointer"
            >
              <ResilientImage
                src={item.image}
                alt={item.imageAlt}
                fallbackLabel={item.title}
                className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${item.imageClass || ''}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B45]/90 via-[#071B45]/30 to-transparent flex items-end p-4">
                <TypewriterSection threshold={0.05} className="space-y-0.5">
                  <TypeText
                    as="p"
                    order={0}
                    text={item.title}
                    cursorSize="md"
                    className="font-display italic text-xl text-white leading-tight"
                  />
                  <TypeText
                    as="p"
                    order={1}
                    text={item.category}
                    className="text-xs text-[#DCEAFF]"
                  />
                </TypewriterSection>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Desktop & Tablet Layout (md+): Pinned center + parallax columns */}
      <div
        ref={contentRef}
        className="hidden md:flex relative z-10 h-screen w-full flex-col items-center justify-center text-center px-6 pointer-events-none"
      >
        <TypewriterSection className="pointer-events-auto flex flex-col items-center space-y-5 max-w-lg bg-white/82 backdrop-blur-md rounded-[36px] px-10 py-10 border border-[#B8D4FF]/80 shadow-[0_20px_56px_rgba(8,102,245,0.12)]">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="w-8 h-[1.5px] bg-[#0866F5]/70 rounded-full" />
            <TypeText
              order={0}
              text="My Strengths"
              align="center"
              className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.26em]"
              inline
            />
            <span aria-hidden="true" className="w-8 h-[1.5px] bg-[#0866F5]/70 rounded-full" />
          </div>

          <TypeText
            as="h2"
            order={1}
            align="center"
            cursorSize="lg"
            segments={[
              { text: 'Personal ', className: 'text-[#071B45]' },
              { text: 'strengths', className: 'font-display italic text-[#0866F5]' },
            ]}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.05]"
          />

          <TypeText
            as="p"
            order={2}
            align="center"
            text={ALL_STRENGTHS.join(' · ')}
            className="text-sm md:text-base text-[#314670] max-w-md leading-relaxed"
          />

          <div className="pt-2">
            <GradientPillButton
              to="/resume"
              variant="solid"
              innerClassName="px-7 py-3 text-sm"
            >
              <TypeText order={3} speed={22} text="View Profile" inline />
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </GradientPillButton>
          </div>
        </TypewriterSection>
      </div>

      <div className="hidden md:flex absolute inset-0 z-20 pointer-events-none items-start justify-center">
        <div className="w-full max-w-[1400px] mx-auto px-12 py-24 grid grid-cols-2 gap-24 lg:gap-40">
          {/* Left column */}
          <div ref={leftColRef} className="flex flex-col items-start">
            {leftItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openLightboxById(item.id)}
                aria-label={`Inspect ${item.title}`}
                className={`${item.offsetClass} ${item.rotation} pointer-events-auto group relative aspect-square w-full max-w-[260px] lg:max-w-[320px] rounded-3xl overflow-hidden border-[4px] border-white bg-[#EEF5FF] shadow-[0_22px_50px_rgba(8,102,245,0.18)] transition-transform duration-500 hover:rotate-0 hover:scale-105 cursor-pointer`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackLabel={item.title}
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${item.imageClass || ''}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B45]/90 via-[#071B45]/25 to-transparent flex items-end p-5 text-left">
                  <TypewriterSection threshold={0.1} className="space-y-0.5">
                    <TypeText
                      as="p"
                      order={0}
                      text={item.title}
                      cursorSize="md"
                      className="font-display italic text-lg md:text-xl text-white leading-tight"
                    />
                    <TypeText
                      as="p"
                      order={1}
                      text={item.category}
                      className="text-[11px] font-medium text-[#DCEAFF]"
                    />
                  </TypewriterSection>
                </div>
              </button>
            ))}
          </div>

          {/* Right column */}
          <div ref={rightColRef} className="flex flex-col items-end">
            {rightItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openLightboxById(item.id)}
                aria-label={`Inspect ${item.title}`}
                className={`${item.offsetClass} ${item.rotation} pointer-events-auto group relative aspect-square w-full max-w-[260px] lg:max-w-[320px] rounded-3xl overflow-hidden border-[4px] border-white bg-[#EEF5FF] shadow-[0_22px_50px_rgba(8,102,245,0.18)] transition-transform duration-500 hover:rotate-0 hover:scale-105 cursor-pointer`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackLabel={item.title}
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${item.imageClass || ''}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B45]/90 via-[#071B45]/25 to-transparent flex items-end p-5 text-left">
                  <TypewriterSection threshold={0.1} className="space-y-0.5">
                    <TypeText
                      as="p"
                      order={0}
                      text={item.title}
                      cursorSize="md"
                      className="font-display italic text-lg md:text-xl text-white leading-tight"
                    />
                    <TypeText
                      as="p"
                      order={1}
                      text={item.category}
                      className="text-[11px] font-medium text-[#DCEAFF]"
                    />
                  </TypewriterSection>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <Lightbox
        items={STRENGTH_CARDS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
