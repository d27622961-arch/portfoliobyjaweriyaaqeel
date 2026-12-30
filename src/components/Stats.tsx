import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS } from '../data/portfolioData';
import { TypeText, TypewriterSection } from './Typewriter';

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * target));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative z-10 py-16 md:py-24 bg-white">
      <TypewriterSection className="max-w-[1240px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16">
        <div className="border-t border-[#DCEAFF] pt-12 md:pt-16 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              viewport={{ once: true, amount: 'some' }}
              className="rounded-3xl bg-[#EEF5FF]/70 border border-[#B8D4FF]/65 p-7 sm:p-8 space-y-2.5 shadow-[0_10px_28px_rgba(8,102,245,0.06)]"
            >
              <div className="text-5xl sm:text-6xl md:text-7xl font-display font-semibold text-[#0866F5] leading-none tracking-tight">
                <AnimatedNumber target={stat.numeric} suffix={stat.suffix} />
              </div>
              <TypeText
                as="h3"
                order={index * 2}
                text={stat.label}
                className="text-xs font-semibold uppercase tracking-[0.22em] text-[#071B45] pt-1"
              />
              <TypeText
                as="p"
                order={index * 2 + 1}
                text={stat.description}
                className="text-sm text-[#314670] max-w-xs leading-relaxed"
              />
            </motion.div>
          ))}
        </div>
      </TypewriterSection>
    </section>
  );
}
