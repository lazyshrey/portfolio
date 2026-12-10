"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radio } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRadio } from "@/components/radio/RadioContext";

/**
 * Floating bottom-right Radio Easter egg button.
 * Only appears once the user has discovered/played the radio, persisting across pages
 * and returning the user directly to the radio player view when clicked.
 */
export const FloatingRadioButton: React.FC = () => {
  const pathname = usePathname();
  const { hasDiscovered, homeMode, openRadioPage } =
    useRadio();

  const isOnRadioView = pathname === "/" && homeMode === "radio";

  return (
    <AnimatePresence>
      {hasDiscovered && !isOnRadioView && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={openRadioPage}
          aria-label="Open radio player"
          title="Radio Easter Egg unlocked — click to open player"
          className="fixed bottom-5 right-5 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/90 text-foreground-secondary backdrop-blur-md shadow-[0_8px_24px_rgb(0,0,0,0.08)] dark:shadow-[0_8px_24px_rgb(0,0,0,0.4)] transition-colors duration-200 hover:text-foreground hover:border-foreground/35 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
        >
          <Radio className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
