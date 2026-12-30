import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SCHOOL_ACTIVITIES, type ActivityEntry } from '../data/portfolioData';
import { ResilientImage } from '../components/ResilientImage';
import { JournalModal } from '../components/JournalModal';
import { ContactFooter } from '../components/ContactFooter';
import { TypeText, TypewriterSection } from '../components/Typewriter';
import { BotanicalSprig, DottedPattern, UpperLeftRibbons } from '../components/WhiteBlueArtBackdrop';

const TOPICS = ['All', 'School', 'Computer', 'Creative', 'Teamwork'] as const;

export function JournalPage() {
  const [activeTopic, setActiveTopic] = useState<(typeof TOPICS)[number]>('All');
  const [selectedEntry, setSelectedEntry] = useState<ActivityEntry | null>(null);

  const filtered =
    activeTopic === 'All'
      ? SCHOOL_ACTIVITIES
      : SCHOOL_ACTIVITIES.filter((entry) => entry.topic === activeTopic);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen relative z-10 text-[#071B45] bg-[linear-gradient(160deg,#EEF5FF_0%,#FFFFFF_38%,#FFFFFF_75%,#EEF5FF_100%)] overflow-x-clip"
    >
      <div className="pointer-events-none absolute top-0 left-0 w-[62vw] max-w-[740px] opacity-65 z-0">
        <UpperLeftRibbons className="w-full h-auto" />
      </div>
      <div className="pointer-events-none hidden lg:block absolute top-28 right-10 opacity-70 z-0">
        <DottedPattern cols={5} rows={4} gap={18} radius={2.2} />
      </div>
      <div className="pointer-events-none hidden lg:block absolute top-44 -right-6 w-36 opacity-60 z-0">
        <BotanicalSprig variant="soft" flip className="w-full h-auto" />
      </div>

      <main className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16 pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#0866F5] uppercase tracking-[0.2em] hover:text-[#071B45] transition-colors mb-8 sm:mb-10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <TypeText text="Back home" speed={20} inline />
        </Link>

        <TypewriterSection startImmediately className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-14">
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
              as="h1"
              order={1}
              cursorSize="lg"
              segments={[
                { text: 'School ', className: 'text-[#071B45]' },
                { text: 'activities', className: 'font-display italic text-[#0866F5]' },
              ]}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.08]"
            />
            <TypeText
              as="p"
              order={2}
              text="Projects, teamwork, and creative tasks that keep me learning and improving every day."
              className="text-sm md:text-base text-[#314670] max-w-md leading-relaxed"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-2xl sm:rounded-full bg-white/90 border border-[#B8D4FF] shadow-[0_8px_24px_rgba(8,102,245,0.08)]">
            {TOPICS.map((topic, idx) => {
              const active = activeTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setActiveTopic(topic)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#0866F5] text-white shadow-[0_4px_12px_rgba(8,102,245,0.28)]'
                      : 'text-[#071B45] hover:bg-[#EEF5FF] hover:text-[#0866F5]'
                  }`}
                >
                  <TypeText order={3 + idx} speed={22} pauseAfter={35} text={topic} inline />
                </button>
              );
            })}
          </div>
        </TypewriterSection>

        <div key={activeTopic} className="space-y-4 sm:space-y-5">
          {filtered.map((entry, index) => (
            <motion.button
              key={entry.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: index * 0.04 }}
              onClick={() => setSelectedEntry(entry)}
              className="group w-full text-left flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6 p-5 sm:p-6 rounded-3xl bg-white/90 hover:bg-white border border-[#B8D4FF]/75 hover:border-[#0866F5]/50 shadow-[0_10px_28px_rgba(8,102,245,0.06)] hover:shadow-[0_18px_40px_rgba(8,102,245,0.12)] transition-all duration-200 cursor-pointer"
            >
              <div className="h-24 sm:h-20 w-full sm:w-28 shrink-0 rounded-2xl overflow-hidden border border-[#DCEAFF] bg-[#EEF5FF]">
                <ResilientImage
                  src={entry.image}
                  alt={entry.imageAlt}
                  fallbackLabel={entry.topic}
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${entry.imagePosition || ''}`}
                />
              </div>

              <TypewriterSection threshold={0.01} className="flex-1 min-w-0 space-y-1.5">
                <TypeText
                  as="div"
                  order={0}
                  text={`${entry.topic} · ${entry.subtitle}`}
                  speed={14}
                  pauseAfter={40}
                  className="text-xs font-medium text-[#0866F5]"
                />
                <TypeText
                  as="h2"
                  order={1}
                  text={entry.title}
                  speed={14}
                  pauseAfter={40}
                  className="text-xl md:text-2xl font-display font-medium text-[#071B45] group-hover:text-[#0866F5] transition-colors"
                />
                <TypeText
                  as="p"
                  order={2}
                  text={entry.excerpt}
                  speed={10}
                  pauseAfter={40}
                  className="text-sm text-[#314670] leading-relaxed"
                />
              </TypewriterSection>

              <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEF5FF] border border-[#B8D4FF] text-[#0866F5] transition-all duration-200 group-hover:bg-[#0866F5] group-hover:border-[#0866F5] group-hover:text-white">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.button>
          ))}
        </div>
      </main>

      <ContactFooter />
      <JournalModal entry={selectedEntry} onClose={() => setSelectedEntry(null)} />
    </motion.div>
  );
}
