"use client";

import { useEffect, useLayoutEffect, useRef, useState, RefObject } from 'react';
import { motion } from 'motion/react';
import "@/styles/TrueFocus.css";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

interface TrueFocusProps {
  sentence?: string;
  separator?: string;
  manualMode?: boolean;
  blurAmount?: number;
  borderColor?: string;
  glowColor?: string;
  animationDuration?: number;
  pauseBetweenAnimations?: number;
}

interface FocusRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const TrueFocus: React.FC<TrueFocusProps> = ({
  sentence = 'Developer Designer',
  separator = ' ',
  manualMode = false,
  blurAmount = 5,
  borderColor = 'green',
  glowColor = 'rgba(0, 255, 0, 0.6)',
  animationDuration = 0.5,
  pauseBetweenAnimations = 1
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const resolvedManualMode = manualMode || prefersReducedMotion;
  const resolvedDuration = prefersReducedMotion ? 0 : animationDuration;
  const words = sentence.split(separator);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lastActiveIndex, setLastActiveIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRefs: React.MutableRefObject<(HTMLSpanElement | null)[]> = useRef([]);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);
  const rafRef = useRef<number | null>(null);
  const [focusRect, setFocusRect] = useState<FocusRect>({
    x: 0,
    y: 0,
    width: 0,
    height: 0
  });

  useEffect(() => {
    if (!resolvedManualMode) {
      const interval = setInterval(
        () => {
          setCurrentIndex(prev => (prev + 1) % words.length);
        },
        (animationDuration + pauseBetweenAnimations) * 1000
      );

      return () => clearInterval(interval);
    }
  }, [resolvedManualMode, animationDuration, pauseBetweenAnimations, words.length]);

  const updateFocusRect = (index: number) => {
    if (!containerRef.current || !wordRefs.current[index]) return;
    const parentRect = containerRef.current.getBoundingClientRect();
    const activeRect = wordRefs.current[index]!.getBoundingClientRect();

    setFocusRect({
      x: activeRect.left - parentRect.left,
      y: activeRect.top - parentRect.top,
      width: activeRect.width,
      height: activeRect.height,
    });
  };

  const scheduleUpdate = (index: number) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => updateFocusRect(index));
  };

  useLayoutEffect(() => {
    if (currentIndex === null || currentIndex === -1) return;
    scheduleUpdate(currentIndex);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [currentIndex, words.length]);

  useEffect(() => {
    const handleResize = () => {
      if (currentIndex === null || currentIndex === -1) return;
      scheduleUpdate(currentIndex);
    };

    window.addEventListener('resize', handleResize);

    if (containerRef.current && 'ResizeObserver' in window) {
      resizeObserverRef.current = new ResizeObserver(() => {
        if (currentIndex === null || currentIndex === -1) return;
        scheduleUpdate(currentIndex);
      });
      resizeObserverRef.current.observe(containerRef.current);
    }

    if (document?.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (currentIndex === null || currentIndex === -1) return;
        scheduleUpdate(currentIndex);
      });
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      resizeObserverRef.current?.disconnect();
    };
  }, [currentIndex]);

  const handleMouseEnter = (index: number) => {
    if (resolvedManualMode) {
      setLastActiveIndex(index);
      setCurrentIndex(index);
      scheduleUpdate(index);
    }
  };

  const handleMouseLeave = () => {
    if (resolvedManualMode) {
      setCurrentIndex(lastActiveIndex ?? 0);
      scheduleUpdate(lastActiveIndex ?? 0);
    }
  };

  return (
    <div className="focus-container" ref={containerRef}>
      {words.map((word, index) => {
        const isActive = index === currentIndex;
        return (
          <span
            key={index}
            ref={el => {
              if (el) {
                wordRefs.current[index] = el;
              }
            }}
            className={`focus-word ${resolvedManualMode ? 'manual' : ''} ${isActive && !resolvedManualMode ? 'active' : ''}`}
            style={
              {
                filter: resolvedManualMode
                  ? isActive
                    ? `blur(0px)`
                    : `blur(${blurAmount}px)`
                  : isActive
                    ? `blur(0px)`
                    : `blur(${blurAmount}px)`,
                transition: `filter ${resolvedDuration}s ease`,
                '--border-color': borderColor,
                '--glow-color': glowColor
              } as React.CSSProperties
            }
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
          >
            {word}
          </span>
        );
      })}

      <motion.div
        className="focus-frame"
        animate={{
          x: focusRect.x,
          y: focusRect.y,
          width: focusRect.width,
          height: focusRect.height,
          opacity: currentIndex >= 0 ? 1 : 0
        }}
        transition={{
          duration: resolvedDuration
        }}
        style={
          {
            '--border-color': borderColor,
            '--glow-color': glowColor
          } as React.CSSProperties
        }
      >
        <span className="corner top-left"></span>
        <span className="corner top-right"></span>
        <span className="corner bottom-left"></span>
        <span className="corner bottom-right"></span>
      </motion.div>
    </div>
  );
};

export default TrueFocus;
