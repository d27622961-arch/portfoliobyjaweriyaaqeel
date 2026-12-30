import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from 'react';

export interface TypeSegment {
  text: string;
  className?: string;
}

interface TypewriterContextValue {
  started: boolean;
  activeOrder: number;
  advance: (fromOrder: number) => void;
  reducedMotion: boolean;
}

const TypewriterContext = createContext<TypewriterContextValue | null>(null);

interface TypewriterSectionProps {
  children: ReactNode;
  className?: string;
  /** Force immediate start without waiting for scroll intersection (e.g., modals or hero). */
  startImmediately?: boolean;
  /** Additional gate that must be true before typing begins. */
  enabled?: boolean;
  /** Initial IntersectionObserver threshold. */
  threshold?: number;
}

/**
 * Coordinates sequential letter-by-letter typing for all <TypeText> children inside a section.
 * Automatically begins when scrolled into view and advances naturally from one element to the next.
 * Never restarts once triggered.
 */
export function TypewriterSection({
  children,
  className = '',
  startImmediately = false,
  enabled = true,
  threshold = 0.01,
}: TypewriterSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(startImmediately);
  const [activeOrder, setActiveOrder] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (startImmediately) {
      setInView(true);
      return;
    }
    if (inView) return;

    const node = containerRef.current;
    if (!node) return;

    const checkVisible = () => {
      const rect = node.getBoundingClientRect();
      // Only visible elements (non-zero box) inside the viewport trigger typing
      if (
        (rect.width > 0 || rect.height > 0) &&
        rect.top < window.innerHeight * 0.96 &&
        rect.bottom > 0
      ) {
        setInView(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -3% 0px' }
    );

    observer.observe(node);

    const onScrollOrResize = () => {
      if (checkVisible()) {
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
        observer.disconnect();
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [startImmediately, inView, threshold]);

  const advance = useCallback((fromOrder: number) => {
    setActiveOrder((prev) => (prev <= fromOrder ? fromOrder + 1 : prev));
  }, []);

  const value = useMemo<TypewriterContextValue>(
    () => ({
      started: inView && enabled,
      activeOrder,
      advance,
      reducedMotion,
    }),
    [inView, enabled, activeOrder, advance, reducedMotion]
  );

  return (
    <TypewriterContext.Provider value={value}>
      <div ref={containerRef} className={className}>
        {children}
      </div>
    </TypewriterContext.Provider>
  );
}

interface TypeTextProps {
  /** Plain string to type (use `segments` for inline mixed font styling). */
  text?: string;
  /** Inline styled segments typed seamlessly as one sequence. */
  segments?: TypeSegment[];
  /** Sequential turn inside parent <TypewriterSection> (0, 1, 2...). */
  order?: number;
  /** Optional HTML wrapper tag. */
  as?: ElementType;
  className?: string;
  /** Optional per-character base typing speed in ms (auto-tuned by length if omitted). */
  speed?: number;
  /** Optional pause in ms before advancing to the next item after finishing. */
  pauseAfter?: number;
  /** Align overlay text inside the invisible ghost box ('inherit' respects responsive Tailwind classes). */
  align?: 'inherit' | 'left' | 'center' | 'right';
  /** Cursor thickness style. */
  cursorSize?: 'sm' | 'md' | 'lg';
  /** Optional inline-block display mode. */
  inline?: boolean;
  /** Optional HTML id attribute for accessibility labels. */
  id?: string;
  /** Optional callback fired once when this text finishes typing. */
  onComplete?: () => void;
}

export function TypeText({
  text,
  segments,
  order = 0,
  as: Tag = 'span',
  className = '',
  speed,
  pauseAfter = 110,
  align = 'inherit',
  cursorSize = 'sm',
  inline = false,
  id,
  onComplete,
}: TypeTextProps) {
  const ctx = useContext(TypewriterContext);
  const started = ctx?.started ?? false;
  const activeOrder = ctx?.activeOrder ?? 0;
  const advance = ctx?.advance;
  const reducedMotion = ctx?.reducedMotion ?? false;

  const fullSegments: TypeSegment[] = useMemo(
    () => (segments && segments.length > 0 ? segments : [{ text: text || '' }]),
    [segments, text]
  );
  const fullText = useMemo(
    () => fullSegments.map((seg) => seg.text).join(''),
    [fullSegments]
  );
  const totalLen = fullText.length;

  const isStandalone = ctx === null;
  const standaloneRef = useRef<HTMLElement>(null);
  const [standaloneStarted, setStandaloneStarted] = useState(false);

  useEffect(() => {
    if (!isStandalone || standaloneStarted) return;
    const node = standaloneRef.current;
    if (!node) return;

    const checkVisible = () => {
      const rect = node.getBoundingClientRect();
      if (
        (rect.width > 0 || rect.height > 0) &&
        rect.top < window.innerHeight * 0.96 &&
        rect.bottom > 0
      ) {
        setStandaloneStarted(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStandaloneStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '0px' }
    );
    observer.observe(node);

    const onScroll = () => {
      if (checkVisible()) {
        window.removeEventListener('scroll', onScroll);
        observer.disconnect();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [isStandalone, standaloneStarted]);

  const shouldStart = isStandalone
    ? standaloneStarted
    : Boolean(started && activeOrder >= order);

  const [count, setCount] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const advancedRef = useRef(false);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Reset cleanly only when the actual text string changes
  useEffect(() => {
    advancedRef.current = false;
    completedRef.current = false;
    if (reducedMotion) {
      setCount(totalLen);
      setIsDone(true);
    } else {
      setCount(0);
      setIsDone(false);
    }
  }, [fullText, totalLen, reducedMotion]);

  // Typing loop — intentionally does NOT schedule ctx.advance() inside setIsDone's render cycle
  useEffect(() => {
    if (!shouldStart || isDone) return;

    if (reducedMotion || totalLen === 0) {
      setCount(totalLen);
      setIsDone(true);
      return;
    }

    let cancelled = false;
    let timerId = 0;

    // Auto-tuned brisk, smooth typing speed so every section stays readable and lively
    const baseSpeed =
      speed ??
      (totalLen <= 20 ? 28 : totalLen <= 55 ? 18 : totalLen <= 120 ? 12 : 8);

    const step = (next: number) => {
      if (cancelled) return;
      setCount(next);

      if (next >= totalLen) {
        setIsDone(true);
        return;
      }

      const ch = fullText[next - 1];
      let delay = baseSpeed + (next % 3) * 3;
      if (ch === '.' || ch === '!' || ch === '?') {
        delay = baseSpeed * 3;
      } else if (ch === ',' || ch === '·') {
        delay = baseSpeed * 1.8;
      } else if (ch === ' ') {
        delay = baseSpeed * 1.1;
      }

      timerId = window.setTimeout(() => step(next + 1), delay);
    };

    timerId = window.setTimeout(() => step(1), 16);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [shouldStart, isDone, reducedMotion, totalLen, fullText, speed]);

  // Fire optional completion callback once when typing finishes
  useEffect(() => {
    if (!isDone || completedRef.current) return;
    if (!reducedMotion && !shouldStart) return;
    completedRef.current = true;
    onCompleteRef.current?.();
  }, [isDone, shouldStart, reducedMotion]);

  // Dedicated advancement effect — guarantees ctx.advance(order) can NEVER be canceled by setIsDone(true) or StrictMode
  useEffect(() => {
    if (!isDone || !advance || !started || activeOrder !== order || advancedRef.current) {
      return;
    }

    const delay = reducedMotion ? 0 : pauseAfter;
    const timerId = window.setTimeout(() => {
      if (!advancedRef.current) {
        advancedRef.current = true;
        advance(order);
      }
    }, delay);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [isDone, advance, started, activeOrder, order, reducedMotion, pauseAfter]);

  const alignClass =
    align === 'center'
      ? 'text-center'
      : align === 'right'
        ? 'text-right'
        : align === 'left'
          ? 'text-left'
          : '';

  const cursorWidth =
    cursorSize === 'lg'
      ? 'w-[2px] md:w-[3px] h-[0.76em]'
      : cursorSize === 'md'
        ? 'w-[1.5px] md:w-[2px] h-[0.86em]'
        : 'w-[1.5px] h-[0.95em]';

  // Render sliced segments cleanly while preserving mixed inline classes
  let remaining = count;
  const renderedSegments = fullSegments.map((seg, idx) => {
    if (remaining <= 0) return null;
    const take = Math.min(remaining, seg.text.length);
    remaining -= take;
    const slice = seg.text.slice(0, take);
    return (
      <span key={idx} className={seg.className}>
        {slice}
      </span>
    );
  });

  const showCursor = shouldStart && !isDone && !reducedMotion;

  return (
    <Tag
      ref={standaloneRef}
      id={id}
      aria-label={fullText}
      className={`relative ${inline ? 'inline-block' : 'block'} ${className}`}
    >
      {/* Invisible ghost reserves exact final dimensions so zero layout shift occurs */}
      <span aria-hidden="true" className="invisible select-none block">
        {fullSegments.map((seg, idx) => (
          <span key={idx} className={seg.className}>
            {seg.text}
          </span>
        ))}
      </span>

      {/* Live typed overlay */}
      <span aria-hidden="true" className={`absolute inset-0 ${alignClass}`}>
        {renderedSegments}
        {showCursor && (
          <span className="inline-block relative w-0 h-[1em] align-baseline">
            <span
              className={`absolute left-0.5 bottom-0 ${cursorWidth} bg-current rounded-full shadow-[0_0_8px_currentColor] animate-cursor-blink`}
              style={{ transform: 'translateY(0.1em)' }}
            />
          </span>
        )}
      </span>
    </Tag>
  );
}
