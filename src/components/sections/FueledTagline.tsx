"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Coffee, Code2 } from "lucide-react";

const EASE_CURVE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface MorphSlotProps {
  showIcon: boolean;
  label: string;
  icon: React.ReactNode;
}

/**
 * Fixed-footprint inline grid slot with an invisible word spacer so "&" never shifts.
 * Both text and icons enter from downwards (y: 10 -> 0) and exit upwards (y: 0 -> -10).
 */
const MorphSlot: React.FC<MorphSlotProps> = ({ showIcon, label, icon }) => (
  <span className="inline-grid align-baseline place-items-center overflow-hidden py-1 -my-1">
    <span aria-hidden="true" className="col-start-1 row-start-1 invisible select-none">
      {label}
    </span>

    <AnimatePresence mode="sync" initial={false}>
      {showIcon ? (
        <motion.span
          key="icon"
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.9 }}
          transition={{ duration: 0.9, ease: EASE_CURVE }}
          style={{ willChange: "transform, opacity" }}
          className="col-start-1 row-start-1 inline-flex items-center justify-center translate-y-[0.04em]"
          aria-label={label}
        >
          {icon}
        </motion.span>
      ) : (
        <motion.span
          key="text"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.9, ease: EASE_CURVE }}
          style={{ willChange: "transform, opacity" }}
          className="col-start-1 row-start-1 inline-block"
        >
          {label}
        </motion.span>
      )}
    </AnimatePresence>
  </span>
);

/**
 * Hero tagline that smoothly morphs "coffee" and "code" into icons
 * with upward-exit / downward-entrance motion and zero layout shift.
 */
export const FueledTagline: React.FC = () => {
  const [showIcons, setShowIcons] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let cancelled = false;
    let timerId: number | undefined;

    const scheduleIconShow = () => {
      timerId = window.setTimeout(() => {
        if (cancelled) return;
        setShowIcons(true);
        timerId = window.setTimeout(() => {
          if (cancelled) return;
          setShowIcons(false);
          scheduleIconShow();
        }, 2800);
      }, 6000);
    };

    scheduleIconShow();

    return () => {
      cancelled = true;
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  return (
    <p className="font-editorial text-4xl sm:text-5xl leading-[1.08] tracking-tight text-foreground">
      Fueled by{" "}
      <MorphSlot
        showIcon={showIcons}
        label="coffee"
        icon={<Coffee className="h-[0.78em] w-[0.78em] stroke-[1.6]" />}
      />{" "}
      &amp;{" "}
      <MorphSlot
        showIcon={showIcons}
        label="code"
        icon={<Code2 className="h-[0.82em] w-[0.82em] stroke-[1.6]" />}
      />
      .
    </p>
  );
};
