import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPUTER_SKILLS_AND_ABOUT, type SkillCardItem } from '../data/portfolioData';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectModal } from '../components/ProjectModal';
import { ContactFooter } from '../components/ContactFooter';
import { TypeText, TypewriterSection } from '../components/Typewriter';
import { BotanicalSprig, DottedPattern, UpperLeftRibbons } from '../components/WhiteBlueArtBackdrop';

const CATEGORIES = ['All', 'Documents', 'Spreadsheets', 'Presentations', 'Skill', 'About'] as const;

export function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedItem, setSelectedItem] = useState<SkillCardItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? COMPUTER_SKILLS_AND_ABOUT
      : COMPUTER_SKILLS_AND_ABOUT.filter((item) => item.category === activeCategory);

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
                text="Computer Skills"
                className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.24em]"
                inline
              />
            </div>
            <TypeText
              as="h1"
              order={1}
              cursorSize="lg"
              segments={[
                { text: 'Skills & ', className: 'text-[#071B45]' },
                { text: 'about', className: 'font-display italic text-[#0866F5]' },
              ]}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.08]"
            />
            <TypeText
              as="p"
              order={2}
              text="The computer applications I practice and love improving as a 9th-grade student."
              className="text-sm md:text-base text-[#314670] max-w-md leading-relaxed"
            />
          </div>

          {/* Interactive filter tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-2xl sm:rounded-full bg-white/90 border border-[#B8D4FF] shadow-[0_8px_24px_rgba(8,102,245,0.08)]">
            {CATEGORIES.map((category, idx) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#0866F5] text-white shadow-[0_4px_12px_rgba(8,102,245,0.28)]'
                      : 'text-[#071B45] hover:bg-[#EEF5FF] hover:text-[#0866F5]'
                  }`}
                >
                  <TypeText order={3 + idx} speed={22} pauseAfter={35} text={category} inline />
                </button>
              );
            })}
          </div>
        </TypewriterSection>

        <div key={activeCategory} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {filteredItems.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              onClick={() => setSelectedItem(item)}
              className="group text-left rounded-3xl bg-white border border-[#B8D4FF]/80 shadow-[0_14px_36px_rgba(8,102,245,0.08)] hover:shadow-[0_22px_50px_rgba(8,102,245,0.16)] hover:border-[#0866F5]/45 overflow-hidden cursor-pointer flex flex-col transition-all duration-300"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF5FF]">
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackLabel={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#071B45]/50 backdrop-blur-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex items-center rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#071B45] border-2 border-[#B8D4FF] shadow-lg">
                    View —{' '}
                    <span className="font-display italic text-[#0866F5] text-base ml-1.5">
                      {item.title}
                    </span>
                  </span>
                </div>
              </div>

              <TypewriterSection threshold={0.01} className="p-6 md:p-7 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  {item.nameOnly ? (
                    <TypeText
                      as="h2"
                      order={0}
                      text={item.title}
                      cursorSize="md"
                      className="text-2xl md:text-3xl font-display italic text-[#071B45]"
                    />
                  ) : (
                    <>
                      <TypeText
                        as="div"
                        order={0}
                        text={`${item.label} · ${item.category}`}
                        className="text-xs font-medium text-[#0866F5]"
                      />
                      <TypeText
                        as="h2"
                        order={1}
                        text={item.title}
                        cursorSize="md"
                        className="text-2xl md:text-3xl font-display italic text-[#071B45]"
                      />
                      <TypeText
                        as="p"
                        order={2}
                        text={item.summary}
                        className="text-sm text-[#314670] leading-relaxed"
                      />
                    </>
                  )}
                </div>
              </TypewriterSection>
            </motion.button>
          ))}
        </div>
      </main>

      <ContactFooter />
      <ProjectModal project={selectedItem} onClose={() => setSelectedItem(null)} />
    </motion.div>
  );
}
