import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SCHOOL_ACTIVITIES, type ActivityEntry } from '../data/portfolioData';
import { GradientPillButton } from './GradientPillButton';
import { ResilientImage } from './ResilientImage';
import { JournalModal } from './JournalModal';
import { TypeText, TypewriterSection } from './Typewriter';
import { BotanicalSprig } from './WhiteBlueArtBackdrop';

export function Journal() {
  const [selectedEntry, setSelectedEntry] = useState<ActivityEntry | null>(null);

  return (
    <section
      id="journal"
      className="relative z-10 py-16 md:py-24 scroll-mt-24 overflow-x-clip bg-white"
    >
      {/* Subtle right-side botanical accent */}
      <div className="pointer-events-none hidden lg:block absolute top-16 -right-8 w-40 opacity-55 animate-float-sway">
        <BotanicalSprig variant="tall" flip className="w-full h-auto" />
      </div>

      <TypewriterSection className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 'some' }}
          className="flex items-end justify-between gap-6 mb-8 sm:mb-10 md:mb-14"
        >
          <div className="space-y-3.5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="w-8 h-[1.5px] bg-[#0866F5]/70 rounded-full shrink-0" />
              <TypeText
                order={0}
                text="School Life"
                className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.24em]"
                inline
              />
            </div>
            <TypeText
              as="h2"
              order={1}
              cursorSize="lg"
              segments={[
                { text: 'School ', className: 'text-[#071B45]' },
                { text: 'activities', className: 'font-display italic text-[#0866F5]' },
              ]}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-display font-semibold tracking-tight leading-[1.08]"
            />
            <TypeText
              as="p"
              order={2}
              text="The activities, projects, and collaborative tasks that help me grow and improve my skills."
              className="text-sm md:text-base text-[#314670] max-w-md leading-relaxed"
            />
          </div>

          <GradientPillButton
            to="/journal"
            variant="outline"
            className="hidden md:inline-flex"
            innerClassName="px-6 py-3 text-sm"
          >
            <TypeText order={17} speed={22} text="View all" inline />
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </GradientPillButton>
        </motion.div>

        {/* Clean rounded activity rows on soft ice-blue surfaces */}
        <div className="space-y-3 sm:space-y-4">
          {SCHOOL_ACTIVITIES.map((entry, index) => {
            const baseOrder = 3 + index * 2;
            return (
              <motion.button
                key={entry.id}
                type="button"
                onClick={() => setSelectedEntry(entry)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                viewport={{ once: true, amount: 'some' }}
                className="group w-full text-left flex items-center gap-3.5 sm:gap-6 p-3.5 sm:p-4 rounded-2xl sm:rounded-full bg-[#EEF5FF]/75 hover:bg-white border border-[#B8D4FF]/70 hover:border-[#0866F5]/55 shadow-[0_6px_22px_rgba(8,102,245,0.05)] hover:shadow-[0_14px_32px_rgba(8,102,245,0.12)] transition-all duration-200 cursor-pointer"
              >
                <div className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-full overflow-hidden border-2 border-white shadow-[0_6px_16px_rgba(8,102,245,0.16)] bg-[#DCEAFF]">
                  <ResilientImage
                    src={entry.image}
                    alt={entry.imageAlt}
                    fallbackLabel={entry.topic}
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 ${entry.imagePosition || ''}`}
                  />
                </div>

                <div className="flex-1 min-w-0 pr-1 sm:pr-2 space-y-1">
                  <TypeText
                    as="h3"
                    order={baseOrder}
                    text={entry.title}
                    speed={16}
                    pauseAfter={30}
                    className="text-[15px] sm:text-lg md:text-xl font-medium text-[#071B45] group-hover:text-[#0866F5] transition-colors leading-snug"
                  />
                  <TypeText
                    as="p"
                    order={baseOrder + 1}
                    text={`${entry.topic} · ${entry.subtitle}`}
                    speed={16}
                    pauseAfter={40}
                    className="text-xs font-medium text-[#314670]"
                  />
                </div>

                <div className="mr-0.5 sm:mr-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white border border-[#B8D4FF] text-[#0866F5] transition-all duration-200 group-hover:bg-[#0866F5] group-hover:border-[#0866F5] group-hover:text-white shadow-sm">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-8 flex md:hidden justify-center">
          <GradientPillButton
            to="/journal"
            variant="outline"
            innerClassName="px-6 py-3 text-sm min-h-[44px]"
          >
            <TypeText text="View all" speed={22} inline />
            <ArrowRight className="h-4 w-4" />
          </GradientPillButton>
        </div>
      </TypewriterSection>

      <JournalModal entry={selectedEntry} onClose={() => setSelectedEntry(null)} />
    </section>
  );
}
