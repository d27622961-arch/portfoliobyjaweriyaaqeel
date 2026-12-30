import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronRight, Target } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TypeText, TypewriterSection } from './Typewriter';

interface HeroProps {
  isReady: boolean;
}

const HERO_ART_SRC = '/assets/aistudio/image_6bba1ec1.png';

/**
 * Exact non-text visual slices of the reference artwork (1672x941):
 * Every polygon is strictly anchored to the intrinsic 1672/941 aspect ratio so
 * zero pixels of the baked navbar, text, or buttons can ever leak at any screen size.
 */
const UPPER_LEFT_RIBBON_CLIP =
  'polygon(0% 0%, 27.6% 0%, 27.6% 12.5%, 20% 18.5%, 11.5% 23%, 0% 24.5%)';

const RIGHT_PORTRAIT_CLIP =
  'polygon(69.6% 0%, 100% 0%, 100% 100%, 46.8% 100%, 46.8% 79%, 49.8% 79%, 49.8% 12.4%, 69.6% 12.4%)';

const LEFT_DOTS_CLIP = 'polygon(0% 61%, 3.55% 61%, 3.55% 74.5%, 0% 74.5%)';

const BOTTOM_WAVES_CLIP =
  'polygon(0% 82.6%, 47.2% 83%, 100% 82.6%, 100% 100%, 0% 100%)';

export function Hero({ isReady }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [typingEnabled, setTypingEnabled] = useState(false);
  const [buttonsVisible, setButtonsVisible] = useState(false);

  useEffect(() => {
    if (!isReady) {
      setTypingEnabled(false);
      setButtonsVisible(false);
      return;
    }
    const timerId = window.setTimeout(() => {
      setTypingEnabled(true);
    }, 60);
    return () => window.clearTimeout(timerId);
  }, [isReady]);

  useEffect(() => {
    if (!isReady || !heroRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(['.hero-fade-in', '.hero-portrait-in'], {
          opacity: 1,
          y: 0,
          scale: 1,
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.hero-fade-in',
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.07,
        }
      ).fromTo(
        '.hero-portrait-in',
        { opacity: 0, scale: 1.015 },
        { opacity: 1, scale: 1, duration: 0.85, clearProps: 'transform' },
        0.08
      );
    }, heroRef);

    return () => ctx.revert();
  }, [isReady]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full overflow-x-clip overflow-y-hidden z-10 bg-[linear-gradient(128deg,#EDF4FF_0%,#FFFFFF_34%,#FFFFFF_56%,#E8F1FF_84%,#D8E9FF_100%)]"
    >
      {/* ================================================================ */}
      {/* DESKTOP / TABLET STAGE (md+): Exact 1672x941 composition mirror  */}
      {/* ================================================================ */}
      <div className="hidden md:flex relative w-full max-w-[1920px] mx-auto aspect-[1672/941] items-center">
        {/* Seamless 16:9 artwork canvas that stays strictly locked to exact image pixels */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden"
        >
          <div className="relative w-full h-full">
            <div className="relative w-full h-full">
              {/* Slice 1: Exact upper-left silk ribbons & watercolor botanical branch */}
              <img
                src={HERO_ART_SRC}
                alt=""
                draggable={false}
                className="absolute inset-0 w-full h-full object-fill"
                style={{
                  clipPath: UPPER_LEFT_RIBBON_CLIP,
                  WebkitClipPath: UPPER_LEFT_RIBBON_CLIP,
                  maskImage:
                    'linear-gradient(to bottom, #000 0%, #000 18%, transparent 25%), linear-gradient(to right, #000 0%, #000 22%, transparent 27.6%)',
                  maskComposite: 'intersect',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, #000 0%, #000 18%, transparent 25%), linear-gradient(to right, #000 0%, #000 22%, transparent 27.6%)',
                  WebkitMaskComposite: 'source-in',
                }}
              />

              {/* Slice 2: Exact right-side portrait (NO butterfly), glowing rings, leaves, dots & glowing wave arc */}
              <img
                src={HERO_ART_SRC}
                alt=""
                draggable={false}
                fetchPriority="high"
                decoding="async"
                className="hero-portrait-in absolute inset-0 w-full h-full object-fill"
                style={{
                  clipPath: RIGHT_PORTRAIT_CLIP,
                  WebkitClipPath: RIGHT_PORTRAIT_CLIP,
                  maskImage:
                    'linear-gradient(to right, transparent 46.8%, rgba(0,0,0,0.45) 48.2%, #000 50.6%, #000 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 46.8%, rgba(0,0,0,0.45) 48.2%, #000 50.6%, #000 100%)',
                }}
              />

              {/* Slice 3: Exact lower-left 3x4 blue dot pattern peeking from the edge */}
              <img
                src={HERO_ART_SRC}
                alt=""
                draggable={false}
                className="absolute inset-0 w-full h-full object-fill"
                style={{
                  clipPath: LEFT_DOTS_CLIP,
                  WebkitClipPath: LEFT_DOTS_CLIP,
                }}
              />

              {/* Slice 4: Exact layered silky white & glowing royal-blue bottom waves */}
              <img
                src={HERO_ART_SRC}
                alt=""
                draggable={false}
                className="absolute inset-0 w-full h-full object-fill"
                style={{
                  clipPath: BOTTOM_WAVES_CLIP,
                  WebkitClipPath: BOTTOM_WAVES_CLIP,
                  maskImage:
                    'linear-gradient(to bottom, transparent 82.6%, #000 84.4%, #000 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, transparent 82.6%, #000 84.4%, #000 100%)',
                }}
              />
            </div>
          </div>

          {/* Gentle luminous white silk veil on left behind live typography to guarantee flawless blend */}
          <div className="absolute inset-y-0 left-0 w-[50%] bg-[radial-gradient(ellipse_78%_54%_at_42%_50%,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0.28)_60%,rgba(255,255,255,0)_100%)]" />
        </div>

        {/* Accessible hidden portrait description for screen readers */}
        <span
          role="img"
          aria-label="Jaweriya Aqeel wearing deep royal blue niqab, hijab, and embroidered abaya surrounded by glowing blue rings and soft waves"
          className="sr-only"
        />

        {/* LIVE INTERACTIVE LEFT TYPOGRAPHY COLUMN aligned directly to reference proportions */}
        <div className="relative z-20 w-full max-w-[1600px] mx-auto px-[5%] pt-[7%] pb-[6%]">
          <TypewriterSection
            startImmediately={true}
            enabled={typingEnabled}
            className="w-[46%] lg:w-[45%] flex flex-col items-start text-left"
          >
            {/* Eyebrow: 4-point blue diamond star + STUDENT • 9TH GRADE + faded blue line */}
            <div className="inline-flex items-center gap-2.5 lg:gap-3 mb-3 lg:mb-[1.1vw]">
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="hero-fade-in shrink-0 text-[#1F75FE]"
              >
                <path
                  d="M8 0.5C8.5 4.8 11.2 7.5 15.5 8C11.2 8.5 8.5 11.2 8 15.5C7.5 11.2 4.8 8.5 0.5 8C4.8 7.5 7.5 4.8 8 0.5Z"
                  fill="currentColor"
                />
              </svg>
              <TypeText
                order={0}
                speed={16}
                pauseAfter={60}
                text={`${PERSONAL_INFO.profession.toUpperCase()} • ${PERSONAL_INFO.grade.toUpperCase()}`}
                className="text-[clamp(0.7rem,1.02vw,0.95rem)] font-bold tracking-[0.2em] text-[#051438] uppercase whitespace-nowrap"
                inline
              />
              <span
                aria-hidden="true"
                className="hero-fade-in inline-block w-[clamp(2.2rem,10vw,12rem)] h-[1.5px] bg-gradient-to-r from-[#5D9BFF]/65 to-[#5D9BFF]/25 rounded-full"
              />
            </div>

            {/* Main Heading: Tall italic Playfair Display — Jaweriya (deep navy) Aqeel (royal blue) */}
            <div className="relative inline-block mb-[0.75vw]">
              <TypeText
                as="h1"
                order={1}
                speed={20}
                pauseAfter={70}
                cursorSize="lg"
                segments={[
                  { text: 'Jaweriya ', className: 'text-[#05112E]' },
                  { text: 'Aqeel', className: 'text-[#0B5CE5]' },
                ]}
                className="text-[clamp(2.45rem,6.1vw,6.3rem)] font-display italic font-semibold leading-[1.03] tracking-[-0.015em] whitespace-nowrap"
              />
            </div>

            {/* Subtitle: Italic Playfair Display — A Creative Thinker in 9th Grade. */}
            <div className="mb-[1.25vw]">
              <TypeText
                as="p"
                order={2}
                speed={15}
                pauseAfter={60}
                segments={[
                  { text: 'A Creative Thinker in ', className: 'text-[#05112E]' },
                  { text: '9th Grade.', className: 'text-[#0B5CE5] font-semibold' },
                ]}
                className="text-[clamp(1.05rem,2.25vw,2.35rem)] font-display italic font-medium leading-snug whitespace-nowrap"
              />
            </div>

            {/* Introduction Paragraph — clean 3-line wrap */}
            <div className="mb-[1.9vw] max-w-[min(42vw,540px)]">
              <TypeText
                as="p"
                order={3}
                speed={9}
                pauseAfter={40}
                onComplete={() => setButtonsVisible(true)}
                text={PERSONAL_INFO.introduction}
                className="text-[clamp(0.88rem,1.25vw,1.22rem)] font-medium text-[#0B1A3A] leading-[1.58]"
              />
            </div>

            {/* Action Buttons reveal smoothly after all Hero text finishes typing (zero layout shift) */}
            <div
              className={`flex flex-wrap items-center gap-[1.1vw] transition-all duration-500 ease-out ${
                buttonsVisible
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 translate-y-3 pointer-events-none'
              }`}
              aria-hidden={!buttonsVisible}
            >
              <button
                type="button"
                tabIndex={buttonsVisible ? 0 : -1}
                onClick={() => scrollToSection('work')}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full px-[clamp(1.6rem,2.6vw,2.7rem)] py-[clamp(0.72rem,1.05vw,1.05rem)] text-[clamp(0.85rem,1.12vw,1.1rem)] font-semibold text-white bg-[linear-gradient(180deg,#1F7DFF_0%,#0866F5_52%,#0449C4_100%)] border border-[#5AA7FF]/80 shadow-[0_12px_28px_rgba(8,102,245,0.4),inset_0_2px_3px_rgba(255,255,255,0.45)] hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>See Skills</span>
                <ChevronRight className="h-[1.1em] w-[1.1em] stroke-[2.6] transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                tabIndex={buttonsVisible ? 0 : -1}
                onClick={() => scrollToSection('contact')}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full px-[clamp(1.45rem,2.3vw,2.4rem)] py-[clamp(0.72rem,1.05vw,1.05rem)] text-[clamp(0.85rem,1.12vw,1.1rem)] font-semibold text-[#051438] bg-white/92 border-[1.5px] border-[#0E64EB] shadow-[0_10px_24px_rgba(8,102,245,0.14)] hover:bg-[#EEF5FF] hover:text-[#0866F5] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Career Goal</span>
                <Target className="h-[1.2em] w-[1.2em] text-[#0866F5] stroke-[2.2]" />
              </button>
            </div>
          </TypewriterSection>
        </div>
      </div>

      {/* ================================================================ */}
      {/* MOBILE / PORTRAIT VIEW (< md): Same exact artwork & portrait     */}
      {/* ================================================================ */}
      <div className="md:hidden relative w-full min-h-[100svh] flex flex-col justify-between pt-20 overflow-hidden">
        {/* Mobile upper-left silky ribbon & watercolor leaves */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 left-0 w-full aspect-[1672/941] opacity-95 z-0"
        >
          <img
            src={HERO_ART_SRC}
            alt=""
            draggable={false}
            className="w-full h-full object-fill"
            style={{
              clipPath: 'polygon(0% 0%, 30% 0%, 27% 18%, 0% 28%)',
              WebkitClipPath: 'polygon(0% 0%, 30% 0%, 27% 18%, 0% 28%)',
              maskImage:
                'linear-gradient(to bottom, #000 0%, #000 18%, transparent 28%), linear-gradient(to right, #000 0%, #000 22%, transparent 30%)',
              maskComposite: 'intersect',
              WebkitMaskImage:
                'linear-gradient(to bottom, #000 0%, #000 18%, transparent 28%), linear-gradient(to right, #000 0%, #000 22%, transparent 30%)',
              WebkitMaskComposite: 'source-in',
            }}
          />
        </div>

        {/* Mobile top-right dots */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 right-0 w-full aspect-[1672/941] z-0"
        >
          <img
            src={HERO_ART_SRC}
            alt=""
            draggable={false}
            className="w-full h-full object-fill"
            style={{
              clipPath: 'polygon(88% 0%, 100% 0%, 100% 18%, 88% 18%)',
              WebkitClipPath: 'polygon(88% 0%, 100% 0%, 100% 18%, 88% 18%)',
            }}
          />
        </div>

        {/* Mobile Live Typewriter Content */}
        <TypewriterSection
          startImmediately={true}
          enabled={typingEnabled}
          className="relative z-20 flex flex-col items-center text-center px-5 pt-6 pb-2"
        >
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="hero-fade-in shrink-0 text-[#1F75FE]"
            >
              <path
                d="M8 0.5C8.5 4.8 11.2 7.5 15.5 8C11.2 8.5 8.5 11.2 8 15.5C7.5 11.2 4.8 8.5 0.5 8C4.8 7.5 7.5 4.8 8 0.5Z"
                fill="currentColor"
              />
            </svg>
            <TypeText
              order={0}
              speed={16}
              pauseAfter={60}
              text={`${PERSONAL_INFO.profession.toUpperCase()} • ${PERSONAL_INFO.grade.toUpperCase()}`}
              className="text-[11px] font-bold tracking-[0.2em] text-[#051438] uppercase whitespace-nowrap"
              inline
            />
          </div>

          <div className="mb-2.5">
            <TypeText
              as="h1"
              order={1}
              speed={20}
              pauseAfter={70}
              cursorSize="lg"
              segments={[
                { text: 'Jaweriya ', className: 'text-[#05112E]' },
                { text: 'Aqeel', className: 'text-[#0B5CE5]' },
              ]}
              className="text-[clamp(2.35rem,11.5vw,3.4rem)] font-display italic font-semibold leading-[1.05] tracking-tight whitespace-nowrap"
            />
          </div>

          <div className="mb-3">
            <TypeText
              as="p"
              order={2}
              speed={15}
              pauseAfter={60}
              segments={[
                { text: 'A Creative Thinker in ', className: 'text-[#05112E]' },
                { text: '9th Grade.', className: 'text-[#0B5CE5] font-semibold' },
              ]}
              className="text-[1.2rem] sm:text-2xl font-display italic font-medium leading-snug"
            />
          </div>

          <div className="mb-5 max-w-[360px]">
            <TypeText
              as="p"
              order={3}
              speed={9}
              pauseAfter={40}
              onComplete={() => setButtonsVisible(true)}
              text={PERSONAL_INFO.introduction}
              className="text-[14px] font-medium text-[#0B1A3A] leading-[1.6]"
            />
          </div>

          <div
            className={`flex flex-wrap items-center justify-center gap-3 transition-all duration-500 ease-out ${
              buttonsVisible
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-3 pointer-events-none'
            }`}
            aria-hidden={!buttonsVisible}
          >
            <button
              type="button"
              tabIndex={buttonsVisible ? 0 : -1}
              onClick={() => scrollToSection('work')}
              className="group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white bg-[linear-gradient(180deg,#1F7DFF_0%,#0866F5_52%,#0449C4_100%)] border border-[#5AA7FF]/80 shadow-[0_10px_22px_rgba(8,102,245,0.36),inset_0_2px_3px_rgba(255,255,255,0.45)] min-h-[46px] whitespace-nowrap cursor-pointer"
            >
              <span>See Skills</span>
              <ChevronRight className="h-4 w-4 stroke-[2.5]" />
            </button>

            <button
              type="button"
              tabIndex={buttonsVisible ? 0 : -1}
              onClick={() => scrollToSection('contact')}
              className="group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[#051438] bg-white/95 border-[1.5px] border-[#0E64EB] shadow-[0_8px_20px_rgba(8,102,245,0.12)] min-h-[46px] whitespace-nowrap cursor-pointer"
            >
              <span>Career Goal</span>
              <Target className="h-4 w-4 text-[#0866F5]" />
            </button>
          </div>
        </TypewriterSection>

        {/* Mobile Exact Butterfly-Free Portrait Crop from the Reference Image */}
        <div className="hero-portrait-in relative w-full mt-2 overflow-hidden z-10">
          <div className="relative w-full aspect-[100/90] overflow-hidden">
            <img
              src={HERO_ART_SRC}
              alt="Jaweriya Aqeel wearing deep royal blue niqab, hijab, and embroidered abaya surrounded by glowing blue rings and soft waves"
              draggable={false}
              className="absolute right-0 bottom-0 h-[113.5%] w-auto max-w-none"
              style={{
                clipPath: RIGHT_PORTRAIT_CLIP,
                WebkitClipPath: RIGHT_PORTRAIT_CLIP,
                maskImage:
                  'linear-gradient(to right, transparent 47%, rgba(0,0,0,0.6) 49%, #000 52%, #000 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 47%, rgba(0,0,0,0.6) 49%, #000 52%, #000 100%)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
