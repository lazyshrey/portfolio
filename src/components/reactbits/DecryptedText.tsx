"use client";

import React, { useState, useRef, useEffect } from "react";

interface DecryptedTextProps {
  text: string;
  className?: string;
  speed?: number;
}

const CHARS = "abcdefghijklmnopqrstuvwxyz0123456789/_-";

/**
 * React Bits-style DecryptedText scramble on hover for understated technical labels.
 */
export const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  className = "",
  speed = 28,
}) => {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [text]);

  const trigger = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    let iteration = 0;

    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((ch, idx) => {
            if (ch === " ") return " ";
            if (idx < iteration) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      iteration += 0.5;
      if (iteration >= text.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, speed);
  };

  return (
    <span onMouseEnter={trigger} className={className}>
      {display}
    </span>
  );
};
