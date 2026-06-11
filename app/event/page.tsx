'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './page.module.css';
import { ELEMENTS, ELEMENT_KEYS } from '@/types/element';
import { DEFAULT_CONTENT, type EventContent } from '@/lib/content';
import { fetchSection } from '@/lib/content.client';

const ELEMENT_LAYOUT = [
  { top: '8%', left: '8%', amplitude: 7, duration: 5, delay: 0, size: 'text-5xl' },
  { top: '6%', right: '8%', amplitude: 5, duration: 6, delay: 0.4, size: 'text-4xl' },
  { top: '30%', left: '3%', amplitude: 9, duration: 4.5, delay: 0.8, size: 'text-4xl' },
  { top: '28%', right: '3%', amplitude: 6, duration: 5.5, delay: 1.2, size: 'text-5xl' },
  { top: '74%', right: '10%', amplitude: 8, duration: 4, delay: 0.6, size: 'text-4xl' },
] as const;

function getTargetCount(base: number): number {
  return base + Math.floor((Date.now() - new Date('2025-01-01').getTime()) / 3600000);
}

function useCountUp(target: number, durationMs: number = 2000): number {
  const [value, setValue] = useState(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    let raf: number;

    function tick(now: number) {
      if (startRef.current === null) {
        startRef.current = now;
      }

      const elapsed = now - startRef.current;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));

      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);

  return value;
}

const HANJA_COLORS: Record<string, string> = {
  mok: 'oklch(0.45 0.14 148)',
  hwa: 'oklch(0.50 0.18 30)',
  to: 'oklch(0.52 0.14 75)',
  geum: 'oklch(0.55 0.08 90)',
  su: 'oklch(0.42 0.14 245)',
} as const;

function FloatingElement({ 
  children, 
  className = '', 
  amplitude = 5, 
  duration = 5, 
  delay = 0,
  style = {}
}: { 
  children: React.ReactNode; 
  className?: string;
  amplitude?: number;
  duration?: number;
  delay?: number;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      animate={{ y: [-amplitude, amplitude, -amplitude] }}
      transition={{ 
        duration, 
        repeat: Infinity, 
        ease: "easeInOut",
        delay 
      }}
    >
      {children}
    </motion.div>
  );
}

function ElementIcon({ elementKey, index }: { elementKey: typeof ELEMENT_KEYS[number]; index: number }) {
  const [tapped, setTapped] = useState(false);
  const el = ELEMENTS[elementKey];
  const layout = ELEMENT_LAYOUT[index];
  const hanjaColor = HANJA_COLORS[elementKey] ?? 'var(--el-mok)';

  const handleTap = useCallback(() => {
    setTapped(true);
    const timer = setTimeout(() => setTapped(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <FloatingElement
      className={styles.elementIconWrapper}
      amplitude={layout.amplitude}
      duration={layout.duration}
      delay={layout.delay}
      style={{
        top: layout.top,
        left: 'left' in layout ? layout.left : undefined,
        right: 'right' in layout ? layout.right : undefined,
      }}
    >
      <motion.button
        type="button"
        onClick={handleTap}
        whileTap={{ scale: 1.15, rotate: [0, -8, 8, -4, 0] }}
        transition={{ duration: 0.4 }}
        className={styles.elementIcon}
        style={{
          color: hanjaColor,
          textShadow: `0 2px 16px color-mix(in oklch, ${hanjaColor} 50%, transparent)`,
          fontSize: layout.size === 'text-5xl' ? '3rem' : '2.25rem',
        }}
        aria-label={`${el.nameKo}(${el.hanja}) - ${el.meaning}`}
      >
        {el.hanja}

        <AnimatePresence>
          {tapped && (
            <motion.span
              initial={{ opacity: 0, y: 8, scale: 0.8 }}
              animate={{ opacity: 1, y: -8, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className={styles.elementTooltip}
            >
              {el.nameKo} - {el.meaning}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </FloatingElement>
  );
}

function CharacterTypeTicker({
  types,
  prefix,
  suffix,
}: {
  types: string[];
  prefix: string;
  suffix: string;
}) {
  const [index, setIndex] = useState(0);
  const list = types.length > 0 ? types : DEFAULT_CONTENT.event.characterTypes;

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % list.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [list.length]);

  const safeIndex = index % list.length;

  return (
    <div className={styles.tickerContainer}>
      <p className={styles.tickerLabel}>{prefix}</p>
      <div className={styles.tickerWindow}>
        <AnimatePresence mode="wait">
          <motion.p
            key={safeIndex}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={styles.tickerText}
          >
            &lsquo;{list[safeIndex]}&rsquo;
          </motion.p>
        </AnimatePresence>
      </div>
      <p className={styles.tickerLabel}>{suffix}</p>
    </div>
  );
}

function WobbleHover({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {children}
    </motion.div>
  );
}

function Blob({ size, variant, color }: { size: number; variant: number; color: string }) {
  const paths = [
    "M44.5,-76.3C57.1,-69.3,66.3,-56.3,73.2,-42.2C80.1,-28.1,84.7,-12.9,83.4,1.9C82.1,16.7,74.9,31.1,65.3,43.2C55.7,55.3,43.7,65.1,30.3,71.3C16.9,77.5,2.1,80.1,-11.8,78.4C-25.7,76.7,-38.7,70.7,-49.9,61.7C-61.1,52.7,-70.5,40.7,-76.3,27.1C-82.1,13.5,-84.3,-1.7,-80.6,-15.3C-76.9,-28.9,-67.3,-40.9,-55.9,-48.6C-44.5,-56.3,-31.3,-59.7,-18.5,-63.1C-5.7,-66.5,6.7,-69.9,19.3,-71.1C31.9,-72.3,44.5,-71.3,44.5,-76.3Z",
    "M41.2,-70.6C53.4,-64.4,63.1,-53.4,70.8,-41.1C78.5,-28.8,84.2,-15.2,83.6,-1.9C83,11.4,76.1,24.5,67.1,35.8C58.1,47.1,47,56.6,34.4,63.1C21.8,69.6,7.7,73.1,-5.8,72.8C-19.3,72.5,-32.3,68.4,-43.9,60.8C-55.5,53.2,-65.7,42.1,-72.6,29.1C-79.5,16.1,-83.1,1.2,-80.3,-12.4C-77.5,-26,-68.3,-38.3,-56.9,-45.2C-45.5,-52.1,-31.9,-53.6,-19.5,-57.8C-7.1,-62,4.1,-68.9,17.3,-71.1C30.5,-73.3,45.7,-70.8,41.2,-70.6Z",
    "M38.9,-67.2C50.4,-61.4,59.3,-50.3,66.8,-38.1C74.3,-25.9,80.4,-12.6,79.8,0.3C79.2,13.2,71.9,25.7,62.7,36.1C53.5,46.5,42.4,54.8,30.2,60.6C18,66.4,4.7,69.7,-8.1,69.1C-20.9,68.5,-33.2,64,-44.1,56.4C-55,48.8,-64.5,38.1,-70.5,25.6C-76.5,13.1,-79,-0.2,-76.1,-12.8C-73.2,-25.4,-64.9,-37.3,-53.9,-44.1C-42.9,-50.9,-29.2,-52.6,-16.6,-56.3C-4,-60,8.5,-65.7,21.3,-67.8C34.1,-69.9,47.2,-68.4,38.9,-67.2Z"
  ];
  
  return (
    <svg
      viewBox="-100 -100 200 200"
      width={size}
      height={size}
      style={{ fill: color }}
    >
      <path d={paths[(variant - 1) % paths.length]} />
    </svg>
  );
}

export default function EventPage() {
  const [event, setEvent] = useState<EventContent>(DEFAULT_CONTENT.event);
  const count = useCountUp(getTargetCount(event.baseCount), 2200);

  useEffect(() => {
    let active = true;
    fetchSection('event').then((data) => {
      if (active) setEvent(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.backgroundLayer} aria-hidden="true">
        <FloatingElement className={styles.blob1} amplitude={10} duration={7}>
          <Blob size={280} variant={1} color="var(--el-mok)" />
        </FloatingElement>
        <FloatingElement className={styles.blob2} amplitude={8} duration={6} delay={1.5}>
          <Blob size={240} variant={2} color="var(--el-hwa)" />
        </FloatingElement>
        <FloatingElement className={styles.blob3} amplitude={6} duration={8} delay={3}>
          <Blob size={200} variant={3} color="var(--el-su)" />
        </FloatingElement>
      </div>

      <div className={styles.elementsLayer} aria-hidden="false">
        {ELEMENT_KEYS.map((key, i) => (
          <ElementIcon key={key} elementKey={key} index={i} />
        ))}
      </div>

      <div className={styles.content}>
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={styles.title}
        >
          <span className={styles.titleMain}>{event.titleMain}</span>
          <span className={styles.titleSub}>{event.titleSub}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <CharacterTypeTicker
            types={event.characterTypes}
            prefix={event.tickerPrefix}
            suffix={event.tickerSuffix}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.7 }}
        >
          <WobbleHover>
            <Link href={event.ctaHref} className={styles.ctaButton}>
              {event.ctaLabel}
            </Link>
          </WobbleHover>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className={styles.count}
        >
          {event.countPrefix}{' '}
          <span className={styles.countNumber}>
            {new Intl.NumberFormat('ko-KR').format(count)}
          </span>
          {event.countSuffix}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.3 }}
        className={styles.footerLink}
      >
        <Link href={event.plantsLinkHref} className={styles.plantsLink}>
          {event.plantsLinkLabel}
        </Link>
      </motion.div>
    </div>
  );
}
