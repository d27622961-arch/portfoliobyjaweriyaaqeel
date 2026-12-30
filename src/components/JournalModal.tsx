import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { ActivityEntry } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { TypeText, TypewriterSection } from './Typewriter';

interface JournalModalProps {
  entry: ActivityEntry | null;
  onClose: () => void;
}

export function JournalModal({ entry, onClose }: JournalModalProps) {
  useEffect(() => {
    if (!entry) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [entry, onClose]);

  return (
    <AnimatePresence>
      {entry && (
        <motion.div
          key="journal-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071B45]/55 backdrop-blur-md p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-modal-title"
        >
          <motion.article
            key={entry.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#B8D4FF] shadow-[0_28px_72px_rgba(7,27,69,0.28)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close activity details"
              className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 backdrop-blur-md border border-[#B8D4FF] text-[#071B45] hover:bg-[#0866F5] hover:border-[#0866F5] hover:text-white transition-colors cursor-pointer shadow-sm"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/8] w-full overflow-hidden bg-[#EEF5FF]">
              <ResilientImage
                src={entry.image}
                alt={entry.imageAlt}
                fallbackLabel={entry.title}
                loading="eager"
                className={`h-full w-full object-cover ${entry.imagePosition || 'object-center'}`}
              />
            </div>

            <TypewriterSection
              key={entry.id}
              startImmediately
              className="p-6 md:p-10 lg:p-12 space-y-6"
            >
              <TypeText
                as="div"
                order={0}
                text={`${entry.topic} · ${entry.subtitle}`}
                className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.2em]"
              />

              <TypeText
                as="h2"
                id="journal-modal-title"
                order={1}
                text={entry.title}
                cursorSize="lg"
                className="text-3xl md:text-4xl lg:text-5xl font-display font-semibold text-[#071B45] leading-tight"
              />

              <TypeText
                as="p"
                order={2}
                text={entry.excerpt}
                className="text-base md:text-lg text-[#314670] leading-relaxed border-b border-[#DCEAFF] pb-6"
              />

              <div className="space-y-5 text-sm md:text-base text-[#071B45] leading-[1.8]">
                {entry.body.map((paragraph, i) => (
                  <TypeText key={i} as="p" order={3 + i} text={paragraph} />
                ))}
              </div>

              <div className="pt-6 border-t border-[#DCEAFF] flex justify-between items-center text-sm">
                <TypeText
                  order={3 + entry.body.length}
                  speed={20}
                  text="Jaweriya Aqeel · 9th Grade"
                  className="text-[#0866F5] font-display italic text-base"
                  inline
                />
                <button
                  type="button"
                  onClick={onClose}
                  className="font-medium text-[#314670] hover:text-[#0866F5] transition-colors cursor-pointer"
                >
                  <TypeText order={4 + entry.body.length} speed={20} text="Close" inline />
                </button>
              </div>
            </TypewriterSection>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
