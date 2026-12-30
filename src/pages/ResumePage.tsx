import { motion } from 'framer-motion';
import { ArrowLeft, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ALL_STRENGTHS,
  COMPUTER_SKILLS_AND_ABOUT,
  PERSONAL_INFO,
  SCHOOL_ACTIVITIES,
  STATS,
} from '../data/portfolioData';
import { GradientPillButton } from '../components/GradientPillButton';
import { ContactFooter } from '../components/ContactFooter';
import { TypeText, TypewriterSection } from '../components/Typewriter';
import { BotanicalSprig, DottedPattern, UpperLeftRibbons } from '../components/WhiteBlueArtBackdrop';

export function ResumePage() {
  const computerSkills = COMPUTER_SKILLS_AND_ABOUT.filter((item) => item.category !== 'About');

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen relative z-10 text-[#071B45] bg-[linear-gradient(160deg,#EEF5FF_0%,#FFFFFF_36%,#FFFFFF_72%,#EEF5FF_100%)] overflow-x-clip"
    >
      <div className="pointer-events-none absolute top-0 left-0 w-[62vw] max-w-[740px] opacity-65 z-0 print:hidden">
        <UpperLeftRibbons className="w-full h-auto" />
      </div>
      <div className="pointer-events-none hidden lg:block absolute top-28 right-10 opacity-70 z-0 print:hidden">
        <DottedPattern cols={5} rows={4} gap={18} radius={2.2} />
      </div>
      <div className="pointer-events-none hidden lg:block absolute top-52 -right-6 w-36 opacity-60 z-0 print:hidden">
        <BotanicalSprig variant="tall" flip className="w-full h-auto" />
      </div>

      <main className="relative z-10 max-w-[1040px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16 pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#0866F5] uppercase tracking-[0.2em] hover:text-[#071B45] transition-colors mb-8 sm:mb-10 print:hidden"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <TypeText text="Back home" speed={20} inline />
        </Link>

        {/* Header */}
        <TypewriterSection
          startImmediately
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DCEAFF] pb-10 sm:pb-12 mb-10 sm:mb-14"
        >
          <div className="space-y-3.5">
            <TypeText
              as="p"
              order={0}
              text={`${PERSONAL_INFO.profession} · ${PERSONAL_INFO.grade}`}
              className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.24em]"
            />
            <TypeText
              as="h1"
              order={1}
              text={PERSONAL_INFO.name}
              cursorSize="lg"
              className="text-4xl sm:text-5xl md:text-7xl font-display font-semibold italic text-[#071B45] leading-[0.98]"
            />
            <TypeText
              as="p"
              order={2}
              text={PERSONAL_INFO.introduction}
              className="text-sm md:text-base text-[#314670] max-w-xl leading-relaxed"
            />
          </div>

          <GradientPillButton
            variant="solid"
            onClick={() => window.print()}
            className="print:hidden self-start md:self-auto"
            innerClassName="px-6 py-3 text-sm min-h-[44px]"
          >
            <Printer className="h-4 w-4" />
            <TypeText order={3} speed={22} text="Print Profile" inline />
          </GradientPillButton>
        </TypewriterSection>

        {/* Summary stats row */}
        <TypewriterSection className="grid grid-cols-3 gap-4 sm:gap-6 border-b border-[#DCEAFF] pb-10 sm:pb-12 mb-10 sm:mb-14">
          {STATS.map((stat, idx) => (
            <div key={stat.label} className="rounded-2xl bg-[#EEF5FF]/75 border border-[#B8D4FF]/65 p-4 sm:p-6">
              <div className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold text-[#0866F5] tabular-nums">
                {stat.value}
              </div>
              <TypeText as="p" order={idx} text={stat.label} className="text-[11px] sm:text-xs font-medium text-[#071B45] mt-1" />
            </div>
          ))}
        </TypewriterSection>

        {/* About Me */}
        <section className="mb-16">
          <TypewriterSection>
            <TypeText
              as="h2"
              order={0}
              text="About Me"
              className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.26em] mb-5"
            />
            <TypeText
              as="p"
              order={1}
              text={PERSONAL_INFO.aboutMe}
              className="text-base md:text-lg text-[#071B45] leading-relaxed max-w-3xl"
            />
          </TypewriterSection>
        </section>

        {/* Computer Skills */}
        <section className="mb-16">
          <TypewriterSection>
            <TypeText
              as="h2"
              order={0}
              text="My Computer Skills"
              className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.26em] mb-8"
            />
            <div className="divide-y divide-[#DCEAFF] border-y border-[#DCEAFF]">
              {(() => {
                let nextOrder = 1;
                return computerSkills.map((skill) => {
                  const titleOrder = nextOrder++;
                  const categoryOrder = skill.nameOnly ? 0 : nextOrder++;
                  const summaryOrder = skill.nameOnly ? 0 : nextOrder++;
                  return (
                    <div
                      key={skill.id}
                      className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
                    >
                      <div className={skill.nameOnly ? 'md:col-span-12' : 'md:col-span-4'}>
                        <TypeText
                          as="h3"
                          order={titleOrder}
                          text={skill.title}
                          cursorSize="md"
                          className="text-xl md:text-2xl font-display italic text-[#071B45]"
                        />
                        {!skill.nameOnly && (
                          <TypeText
                            as="p"
                            order={categoryOrder}
                            text={skill.category}
                            className="text-xs font-medium text-[#0866F5] mt-1"
                          />
                        )}
                      </div>
                      {!skill.nameOnly && (
                        <div className="md:col-span-8 flex items-center">
                          <TypeText
                            as="p"
                            order={summaryOrder}
                            text={skill.summary}
                            className="text-sm md:text-base text-[#314670] leading-relaxed"
                          />
                        </div>
                      )}
                    </div>
                  );
                });
              })()}
            </div>
          </TypewriterSection>
        </section>

        {/* School Activities */}
        <section className="mb-16">
          <TypewriterSection>
            <TypeText
              as="h2"
              order={0}
              text="My School Activities"
              className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.26em] mb-8"
            />
            <div className="divide-y divide-[#DCEAFF] border-y border-[#DCEAFF]">
              {SCHOOL_ACTIVITIES.map((activity, idx) => {
                const base = 1 + idx * 2;
                return (
                  <div
                    key={activity.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-semibold text-[#0866F5] tabular-nums w-6 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <TypeText
                        order={base}
                        text={activity.title}
                        speed={13}
                        pauseAfter={20}
                        className="text-sm md:text-base font-medium text-[#071B45]"
                        inline
                      />
                    </div>
                    <TypeText
                      order={base + 1}
                      text={activity.topic}
                      speed={14}
                      pauseAfter={20}
                      className="text-xs font-medium text-[#314670] pl-10 sm:pl-0"
                      inline
                    />
                  </div>
                );
              })}
            </div>
          </TypewriterSection>
        </section>

        {/* Strengths */}
        <section className="mb-16">
          <TypewriterSection>
            <TypeText
              as="h2"
              order={0}
              text="My Strengths"
              className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.26em] mb-8"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8 text-base font-medium text-[#071B45]">
              {ALL_STRENGTHS.map((strength, idx) => (
                <div key={strength} className="border-b border-[#DCEAFF] pb-3">
                  <TypeText order={1 + idx} text={strength} speed={18} pauseAfter={25} />
                </div>
              ))}
            </div>
          </TypewriterSection>
        </section>

        {/* Career Goal */}
        <section className="border-t border-[#DCEAFF] pt-12">
          <TypewriterSection>
            <TypeText
              as="h2"
              order={0}
              text="My Career Goal"
              className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.26em] mb-5"
            />
            <TypeText
              as="p"
              order={1}
              text={PERSONAL_INFO.careerGoal}
              cursorSize="md"
              className="text-xl md:text-2xl font-display italic text-[#071B45] leading-relaxed max-w-3xl"
            />
          </TypewriterSection>
        </section>
      </main>

      <div className="print:hidden">
        <ContactFooter />
      </div>
    </motion.div>
  );
}
