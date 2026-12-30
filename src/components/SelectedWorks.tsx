import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  COMPUTER_SKILLS_AND_ABOUT,
  PERSONAL_INFO,
  type SkillCardItem,
} from '../data/portfolioData';
import { GradientPillButton } from './GradientPillButton';
import { ResilientImage } from './ResilientImage';
import { ProjectModal } from './ProjectModal';
import { TypeText, TypewriterSection } from './Typewriter';
import { BotanicalSprig, DottedPattern } from './WhiteBlueArtBackdrop';

export function SelectedWorks() {
  const [selectedItem, setSelectedItem] = useState<SkillCardItem | null>(null);

  return (
    <section
      id="work"
      className="relative z-10 py-16 md:py-24 scroll-mt-24 overflow-x-clip bg-[linear-gradient(180deg,#FFFFFF_0%,#EEF5FF_52%,#FFFFFF_100%)]"
    >
      {/* Subtle decorative blue accents matching hero artwork */}
      <div className="pointer-events-none hidden lg:block absolute top-10 right-6 opacity-70 animate-float-gentle">
        <DottedPattern cols={6} rows={4} gap={18} radius={2.2} />
      </div>
      <div className="pointer-events-none hidden lg:block absolute bottom-12 -left-4 w-36 opacity-60 animate-float-sway">
        <BotanicalSprig variant="soft" className="w-full h-auto" />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16">
        {/* Header */}
        <TypewriterSection threshold={0.02}>
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 'some' }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14"
          >
            <div className="w-full space-y-3.5">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="w-8 h-[1.5px] bg-[#0866F5]/70 rounded-full shrink-0" />
                <TypeText
                  order={0}
                  text="Computer Skills & About"
                  className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.24em]"
                  inline
                />
              </div>
              <TypeText
                as="h2"
                order={1}
                cursorSize="lg"
                segments={[
                  { text: 'Core ', className: 'text-[#071B45]' },
                  { text: 'skills', className: 'font-display italic text-[#0866F5]' },
                ]}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-display font-semibold tracking-tight leading-[1.08]"
              />
              <TypeText
                as="p"
                order={2}
                text={PERSONAL_INFO.aboutMe}
                className="text-sm md:text-base text-[#314670] max-w-xl leading-relaxed"
              />
            </div>

            <GradientPillButton
              to="/work"
              variant="outline"
              className="hidden md:inline-flex"
              innerClassName="px-6 py-3 text-sm"
            >
              <TypeText order={3} speed={22} text="View all skills" inline />
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </GradientPillButton>
          </motion.div>
        </TypewriterSection>

        {/* Bento Grid: 1-column full cards on mobile, 7 / 5 / 5 / 7 bento on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {COMPUTER_SKILLS_AND_ABOUT.map((item, index) => {
            const mobileAspect =
              item.category === 'Spreadsheets' ||
              item.category === 'Presentations' ||
              item.nameOnly
                ? 'aspect-[4/3]'
                : 'aspect-[16/9]';

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                viewport={{ once: true, amount: 'some' }}
                className={`${item.colSpan} md:h-[400px] lg:h-[440px] group relative flex flex-col items-stretch justify-start md:block w-full min-w-0 text-left bg-white border border-[#B8D4FF]/75 rounded-3xl overflow-hidden shadow-[0_14px_38px_rgba(8,102,245,0.08)] hover:shadow-[0_22px_52px_rgba(8,102,245,0.16)] hover:border-[#0866F5]/45 transition-all duration-300 cursor-pointer`}
              >
                {/* Image frame */}
                <div
                  className={`relative shrink-0 w-full ${mobileAspect} md:aspect-auto md:h-full overflow-hidden bg-[#EEF5FF]`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackLabel={item.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle blue-tinted bottom scrim for crisp white text over photography on desktop */}
                  <div
                    aria-hidden="true"
                    className="hidden md:block absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#071B45]/92 via-[#071B45]/58 to-transparent transition-opacity duration-400 group-hover:opacity-0"
                  />
                </div>

                {/* Caption: white card surface on mobile, overlaid bottom-left on desktop */}
                <div className="w-full p-5 sm:p-6 md:p-0 md:absolute md:bottom-6 md:left-6 md:right-6 md:w-auto flex items-end justify-between transition-opacity duration-300 md:group-hover:opacity-0">
                  {item.nameOnly ? (
                    <TypewriterSection threshold={0.05} className="w-full max-w-md">
                      <TypeText
                        as="h3"
                        order={0}
                        text={item.title}
                        cursorSize="md"
                        className="text-2xl font-display font-medium italic text-[#071B45] md:text-white leading-tight"
                      />
                    </TypewriterSection>
                  ) : (
                    <TypewriterSection threshold={0.05} className="w-full max-w-md space-y-1.5">
                      <TypeText
                        as="p"
                        order={0}
                        text={`${item.label} · ${item.category}`}
                        className="text-xs font-medium text-[#0866F5] md:text-[#DCEAFF]"
                      />
                      <TypeText
                        as="h3"
                        order={1}
                        text={item.title}
                        cursorSize="md"
                        className="text-2xl font-display font-medium italic text-[#071B45] md:text-white leading-tight"
                      />
                      <TypeText
                        as="p"
                        order={2}
                        text={item.summary}
                        className="text-sm text-[#314670] md:text-white/90 leading-relaxed"
                      />
                    </TypewriterSection>
                  )}
                </div>

                {/* Hover backdrop + clean white pill button */}
                <div className="hidden md:flex absolute inset-0 items-center justify-center bg-[#071B45]/55 backdrop-blur-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex items-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#071B45] border-2 border-[#B8D4FF] shadow-[0_14px_34px_rgba(8,102,245,0.28)] transform translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                    View —{' '}
                    <span className="font-display italic text-[#0866F5] text-base ml-1.5">
                      {item.title}
                    </span>
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile View all link */}
        <div className="mt-9 flex md:hidden justify-center">
          <GradientPillButton
            to="/work"
            variant="outline"
            innerClassName="px-6 py-3 text-sm min-h-[44px]"
          >
            <TypeText text="View all skills" speed={22} inline />
            <ArrowRight className="h-4 w-4" />
          </GradientPillButton>
        </div>
      </div>

      <ProjectModal project={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}
