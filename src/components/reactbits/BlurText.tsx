"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  animateBy?: "words" | "letters";
  stepDelay?: number;
}

/**
 * React Bits-style GPU-composited BlurText reveal.
 * Uses only transform (translate3d), opacity, and filter: blur for smooth 60/120fps playback.
 */
export const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 0,
  className = "",
  animateBy = "words",
  stepDelay = 0.045,
}) => {
  const segments = useMemo(
    () => (animateBy === "words" ? text.split(" ") : text.split("")),
    [text, animateBy]
  );

  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {segments.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.55,
            delay: delay + index * stepDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ willChange: "transform, filter, opacity" }}
          className="inline-block"
        >
          {segment === " " ? "\u00A0" : segment}
          {animateBy === "words" && index < segments.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
};
