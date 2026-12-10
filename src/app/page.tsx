"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Hero } from "@/components/sections/Hero";
import { HiddenRadio } from "@/components/sections/HiddenRadio";
import { useRadio } from "@/components/radio/RadioContext";

/**
 * Home view switcher:
 * Scrolling stays purely on the Hero section—the hidden radio console is
 * revealed exclusively when clicking the profile avatar speaker trigger
 * (or the unlocked bottom-right Radio button).
 */
export default function Page() {
  const { homeMode, setHomeMode } = useRadio();

  useEffect(() => {
    if (homeMode !== "radio") return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHomeMode("hero");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [homeMode, setHomeMode]);

  return (
    <div className="min-h-[100dvh] relative overflow-x-clip">
      <AnimatePresence mode="wait" initial={false}>
        {homeMode === "radio" ? (
          <motion.div
            key="radio-view"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            style={{ willChange: "transform, opacity" }}
          >
            <HiddenRadio onExit={() => setHomeMode("hero")} />
          </motion.div>
        ) : (
          <motion.main
            key="hero-view"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ willChange: "transform, opacity" }}
            className="min-h-[100dvh] flex flex-col justify-center"
          >
            <Hero onOpenRadio={() => setHomeMode("radio")} />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
