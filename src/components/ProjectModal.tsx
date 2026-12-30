import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { SkillCardItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { GradientPillButton } from './GradientPillButton';
import { TypeText, TypewriterSection } from './Typewriter';

interface ProjectModalProps {
  project: SkillCardItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071B45]/55 backdrop-blur-md p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#B8D4FF] shadow-[0_28px_72px_rgba(7,27,69,0.28)]"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 backdrop-blur-md border border-[#B8D4FF] text-[#071B45] hover:bg-[#0866F5] hover:border-[#0866F5] hover:text-white transition-colors cursor-pointer shadow-sm"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Media header */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EEF5FF]">
              <ResilientImage
                src={project.image}
                alt={project.imageAlt}
                fallbackLabel={project.title}
                loading="eager"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"
              />
            </div>

            {/* Body */}
            <TypewriterSection
              key={project.id}
              startImmediately
              className="p-6 md:p-10 lg:p-12 space-y-8"
            >
              <div className="space-y-3">
                {!project.nameOnly && (
                  <TypeText
                    as="div"
                    order={0}
                    text={`${project.label} · ${project.category}`}
                    className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.2em]"
                  />
                )}
                <TypeText
                  as="h2"
                  id="project-modal-title"
                  order={project.nameOnly ? 0 : 1}
                  text={project.title}
                  cursorSize="lg"
                  className="text-3xl md:text-5xl font-display font-semibold italic text-[#071B45]"
                />
                {!project.nameOnly && (
                  <TypeText
                    as="p"
                    order={2}
                    text={project.summary}
                    className="text-base md:text-lg text-[#314670] leading-relaxed max-w-2xl"
                  />
                )}
              </div>

              {!project.nameOnly && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#DCEAFF] pt-8">
                  <div className="md:col-span-2 space-y-4">
                    <TypeText
                      as="h3"
                      order={3}
                      text="Overview"
                      className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.22em]"
                    />
                    <TypeText
                      as="p"
                      order={4}
                      text={project.overview}
                      className="text-sm md:text-base text-[#071B45] leading-relaxed"
                    />
                  </div>

                  <div className="space-y-6">
                    <div>
                      <TypeText
                        as="h3"
                        order={5}
                        text="Focus Area"
                        className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.22em] mb-2"
                      />
                      <TypeText
                        as="p"
                        order={6}
                        text={project.focusArea}
                        className="text-sm font-medium text-[#071B45]"
                      />
                    </div>
                    <div>
                      <TypeText
                        as="h3"
                        order={7}
                        text="Key Highlights"
                        className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.22em] mb-2"
                      />
                      <ul className="space-y-1.5 text-sm text-[#314670]">
                        {project.highlights.map((item, idx) => (
                          <li key={item}>
                            <TypeText order={8 + idx} text={item} speed={14} pauseAfter={25} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DCEAFF] pt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-sm font-medium text-[#314670] hover:text-[#0866F5] transition-colors cursor-pointer"
                >
                  <TypeText order={project.nameOnly ? 1 : 8 + project.highlights.length} speed={20} text="Back to portfolio" inline />
                </button>
                <GradientPillButton
                  to="/resume"
                  onClick={onClose}
                  variant="solid"
                  innerClassName="px-6 py-2.5 text-sm"
                >
                  <TypeText order={project.nameOnly ? 2 : 9 + project.highlights.length} speed={20} text="View full profile" inline />
                  <ArrowUpRight className="h-4 w-4" />
                </GradientPillButton>
              </div>
            </TypewriterSection>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
