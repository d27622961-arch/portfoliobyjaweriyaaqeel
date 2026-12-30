import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FOOTER_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { TypeText, TypewriterSection } from './Typewriter';
import {
  BotanicalSprig,
  DottedPattern,
  LayeredBottomWaves,
  UpperLeftRibbons,
} from './WhiteBlueArtBackdrop';

export function ContactFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden scroll-mt-24 pt-20 md:pt-28 pb-0 border-t border-[#DCEAFF] bg-[linear-gradient(165deg,#FFFFFF_0%,#EEF5FF_48%,#DCEAFF_100%)] text-[#071B45]"
    >
      {/* Matching flowing abstract upper-left ribbons */}
      <div className="pointer-events-none absolute top-0 left-0 w-[62vw] max-w-[700px] opacity-60 z-0">
        <UpperLeftRibbons className="w-full h-auto" />
      </div>

      {/* Decorative dotted blue patterns */}
      <div className="pointer-events-none hidden sm:block absolute top-12 right-8 md:right-14 opacity-75 z-0 animate-float-gentle">
        <DottedPattern cols={6} rows={4} gap={18} radius={2.2} />
      </div>
      <div className="pointer-events-none hidden md:block absolute bottom-32 left-10 opacity-65 z-0">
        <DottedPattern cols={5} rows={3} gap={18} radius={2.2} />
      </div>

      {/* Delicate botanical leaf illustrations */}
      <div className="pointer-events-none hidden sm:block absolute bottom-20 left-0 lg:left-8 w-28 lg:w-36 opacity-80 z-10 animate-float-sway">
        <BotanicalSprig variant="soft" className="w-full h-auto" />
      </div>
      <div className="pointer-events-none hidden sm:block absolute bottom-20 right-0 lg:right-8 w-28 lg:w-36 opacity-80 z-10 animate-float-sway" style={{ animationDelay: '1.6s' }}>
        <BotanicalSprig variant="tall" flip className="w-full h-auto" />
      </div>

      {/* Career Goal Content */}
      <TypewriterSection className="relative z-20 max-w-[1200px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16">
        <div className="text-center flex flex-col items-center mb-14 sm:mb-16 md:mb-20">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 sm:gap-4 mb-5">
            <span aria-hidden="true" className="w-8 sm:w-12 h-[1.5px] bg-[#0866F5]/65 rounded-full" />
            <TypeText
              as="p"
              order={0}
              align="center"
              text="My Career Goal"
              className="text-xs sm:text-[13px] font-semibold text-[#0866F5] uppercase tracking-[0.26em]"
              inline
            />
            <span aria-hidden="true" className="w-8 sm:w-12 h-[1.5px] bg-[#0866F5]/65 rounded-full" />
          </div>

          {/* Heading */}
          <div className="relative inline-block mb-5 sm:mb-6 max-w-3xl">
            <TypeText
              as="h2"
              order={1}
              align="center"
              cursorSize="lg"
              segments={[
                { text: 'Building a ', className: 'text-[#071B45]' },
                { text: 'future', className: 'font-display italic text-[#0866F5]' },
                { text: ' in technology', className: 'text-[#071B45]' },
              ]}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.1]"
            />
          </div>

          {/* Career Goal Paragraph */}
          <TypeText
            as="p"
            order={2}
            align="center"
            text={PERSONAL_INFO.careerGoal}
            className="text-sm sm:text-base md:text-lg text-[#314670] max-w-2xl mb-8 sm:mb-10 leading-relaxed"
          />

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
            <Link
              to="/resume"
              className="group inline-flex items-center justify-center gap-2 rounded-full px-7 sm:px-8 py-3.5 text-sm sm:text-[15px] font-semibold text-white bg-[linear-gradient(180deg,#1F7DFF_0%,#0866F5_52%,#0449C4_100%)] border border-[#5AA7FF]/80 shadow-[0_12px_28px_rgba(8,102,245,0.38),inset_0_2px_3px_rgba(255,255,255,0.45)] hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer min-h-[48px] whitespace-nowrap"
            >
              <TypeText order={3} speed={20} pauseAfter={70} text="Explore my profile" inline />
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex items-center justify-center gap-2 rounded-full px-7 sm:px-8 py-3.5 text-sm sm:text-[15px] font-semibold text-[#051438] bg-white/95 border-[1.5px] border-[#0E64EB] shadow-[0_10px_24px_rgba(8,102,245,0.14)] hover:bg-[#EEF5FF] hover:text-[#0866F5] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer min-h-[48px] whitespace-nowrap"
            >
              <ArrowUp className="h-4 w-4 text-[#0866F5] transition-transform duration-200 group-hover:-translate-y-0.5" />
              <TypeText order={4} speed={20} text="Back to top" inline />
            </button>
          </div>
        </div>

        {/* Footer Bar */}
        <TypewriterSection className="bg-white/85 backdrop-blur-md border border-[#B8D4FF]/80 rounded-3xl sm:rounded-full px-6 py-4 mb-6 sm:mb-8 shadow-[0_12px_32px_rgba(8,102,245,0.1)] flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-5 sm:gap-6">
            <Link
              to="/"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#071B45] text-white font-display font-semibold text-xs hover:bg-[#0866F5] transition-colors shadow-sm"
              aria-label="Home"
            >
              JA
            </Link>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm font-medium text-[#071B45]">
              {FOOTER_LINKS.map((link, idx) => (
                <Link
                  key={link.name}
                  to={link.to}
                  className="hover:text-[#0866F5] transition-colors whitespace-nowrap py-1"
                >
                  <TypeText order={idx} speed={22} pauseAfter={40} text={link.name} inline />
                </Link>
              ))}
            </div>
          </div>

          <div className="text-xs sm:text-sm font-medium text-[#314670] whitespace-nowrap">
            <TypeText order={FOOTER_LINKS.length} speed={20} text="Always eager to learn" inline />
          </div>
        </TypewriterSection>
      </TypewriterSection>

      {/* Layered royal-blue & white flowing waves across the footer base */}
      <LayeredBottomWaves compact className="relative z-10 w-full -mt-4" />
    </footer>
  );
}
