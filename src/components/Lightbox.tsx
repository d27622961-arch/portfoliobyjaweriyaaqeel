import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { StrengthItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { TypeText, TypewriterSection } from './Typewriter';

interface LightboxProps {
  items: StrengthItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (items.length === 0) return;
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-[#EEF5FF]/92 backdrop-blur-xl p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white border border-[#B8D4FF] text-[#071B45] hover:bg-[#0866F5] hover:border-[#0866F5] hover:text-white transition-colors cursor-pointer shadow-sm"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Counter */}
          <div className="absolute top-6 sm:top-8 left-5 sm:left-6 md:left-10 text-xs font-semibold text-[#0866F5] uppercase tracking-[0.25em] tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </div>

          {/* Main frame */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col items-center gap-4 sm:gap-6 max-w-3xl w-full mt-8 sm:mt-0"
          >
            <div className="relative flex items-center justify-center w-full">
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous strength"
                className="hidden sm:flex mr-4 h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white border border-[#B8D4FF] text-[#071B45] hover:bg-[#0866F5] hover:border-[#0866F5] hover:text-white transition-colors cursor-pointer shadow-sm"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-square w-full max-w-[min(85vw,500px)] max-h-[55vh] sm:max-h-[62vh] rounded-3xl overflow-hidden border-[4px] border-white bg-white shadow-[0_24px_60px_rgba(8,102,245,0.18)]"
              >
                <ResilientImage
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  fallbackLabel={activeItem.title}
                  loading="eager"
                  className={`h-full w-full object-cover ${activeItem.imageClass || ''}`}
                />
              </motion.div>

              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next strength"
                className="hidden sm:flex ml-4 h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white border border-[#B8D4FF] text-[#071B45] hover:bg-[#0866F5] hover:border-[#0866F5] hover:text-white transition-colors cursor-pointer shadow-sm"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <TypewriterSection
              key={activeItem.id}
              startImmediately
              className="text-center max-w-lg px-4 space-y-2"
            >
              <TypeText
                as="div"
                order={0}
                align="center"
                text={activeItem.category}
                className="text-xs font-semibold text-[#0866F5] uppercase tracking-[0.2em]"
              />
              <TypeText
                as="h3"
                order={1}
                align="center"
                text={activeItem.title}
                cursorSize="md"
                className="text-2xl md:text-3xl font-display font-semibold italic text-[#071B45]"
              />
              <TypeText
                as="p"
                order={2}
                align="center"
                text={activeItem.caption}
                className="text-sm text-[#314670] leading-relaxed"
              />
            </TypewriterSection>

            {/* Mobile arrows */}
            <div className="flex sm:hidden items-center gap-4">
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous strength"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white border border-[#B8D4FF] text-[#071B45] hover:bg-[#0866F5] hover:text-white transition-colors cursor-pointer shadow-sm"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next strength"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white border border-[#B8D4FF] text-[#071B45] hover:bg-[#0866F5] hover:text-white transition-colors cursor-pointer shadow-sm"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
