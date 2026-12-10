"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { toast } from "sonner";

const KONAMI_SEQUENCE = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
] as const;

const MATRIX_GLYPHS =
  "01アイウエオカキクケコサシスセソタチツテトナニヌネノ<>{}[]/*=+-";

/**
 * Temporary shortcut Easter egg (↑ ↑ ↓ ↓ ← →).
 * Toggles a lightweight hardware-accelerated monochrome canvas glyph rain overlay.
 */
export const KonamiMatrixEgg: React.FC = () => {
  const [active, setActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "Escape" && active) {
        setActive(false);
        return;
      }

      const key = e.key.toLowerCase();
      if (key === KONAMI_SEQUENCE[progressRef.current]) {
        progressRef.current += 1;
        if (progressRef.current === KONAMI_SEQUENCE.length) {
          progressRef.current = 0;
          setActive((prev) => {
            const next = !prev;
            if (next) {
              toast("Konami Code unlocked", {
                description:
                  "Shortcut ↑↑↓↓←→ triggered. Press Esc to exit.",
                action: {
                  label: "Exit",
                  onClick: () => setActive(false),
                },
              });
            }
            return next;
          });
        }
      } else {
        progressRef.current =
          progressRef.current === 2 && key === "arrowup"
            ? 2
            : key === KONAMI_SEQUENCE[0]
              ? 1
              : 0;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const fontSize = 14;
    let columns = 0;
    let drops: number[] = [];
    let rafId = 0;
    let lastTick = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.max(1, Math.floor(window.innerWidth / fontSize));
      drops = Array.from(
        { length: columns },
        () => Math.floor(Math.random() * -30)
      );
    };

    resize();
    window.addEventListener("resize", resize);

    const isDark = resolvedTheme === "dark";

    const draw = (now: number) => {
      rafId = window.requestAnimationFrame(draw);
      if (now - lastTick < 48) return;
      lastTick = now;

      ctx.fillStyle = isDark
        ? "rgba(10, 10, 10, 0.12)"
        : "rgba(250, 250, 250, 0.14)";
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      ctx.font = `${fontSize}px monospace`;
      ctx.fillStyle = isDark
        ? "rgba(255, 255, 255, 0.42)"
        : "rgba(24, 24, 27, 0.34)";

      for (let i = 0; i < drops.length; i++) {
        const char =
          MATRIX_GLYPHS[Math.floor(Math.random() * MATRIX_GLYPHS.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        if (y > 0) {
          ctx.fillText(char, x, y);
        }
        if (y > window.innerHeight && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [active, resolvedTheme]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none"
    />
  );
};
