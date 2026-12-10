"use client";

import React, { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";
import { useTheme } from "next-themes";
import {
  MAX_RIPPLES,
  vertexShader,
  fragmentShader,
} from "@/components/reactbits/fluidRippleShader";

/**
 * Low-overhead GPU fluid crest backdrop.
 * Renders at capped 1.0 DPR without mouse-hover tracking so hovering never spikes CPU/GPU
 * or pulls focus toward the cursor.
 */
export const FluidRippleCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const targetThemeRef = useRef(0);

  useEffect(() => {
    targetThemeRef.current = resolvedTheme === "dark" ? 1 : 0;
  }, [resolvedTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        dpr: 1,
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.style.transform = "translate3d(0, 0, 0)";
    canvas.style.willChange = "transform";
    container.appendChild(canvas);

    const rippleData: number[] = new Array(MAX_RIPPLES * 4).fill(0);
    let rippleIndex = 0;

    let currentTheme = targetThemeRef.current;
    const startTime = performance.now();

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [container.clientWidth || 1, container.clientHeight || 1] },
        uTheme: { value: currentTheme },
        uRipples: { value: rippleData },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      program.uniforms.uResolution.value = [w, h];
    };
    resize();

    const onPointerDown = (e: PointerEvent) => {
      const x = e.clientX / Math.max(window.innerWidth, 1);
      const y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
      const elapsed = (performance.now() - startTime) * 0.001;
      const base = rippleIndex * 4;
      rippleData[base] = x;
      rippleData[base + 1] = y;
      rippleData[base + 2] = elapsed;
      rippleData[base + 3] = 0.7;
      rippleIndex = (rippleIndex + 1) % MAX_RIPPLES;
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    let rafId = 0;
    let startTimerId = 0;
    let isVisible = !document.hidden;
    let lastRender = 0;
    const FRAME_INTERVAL = 1000 / 36;

    const renderFrame = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      currentTheme += (targetThemeRef.current - currentTheme) * 0.08;

      program.uniforms.uTime.value = elapsed;
      program.uniforms.uTheme.value = currentTheme;

      renderer.render({ scene: mesh });
    };

    const tick = (now: number) => {
      if (isVisible && now - lastRender >= FRAME_INTERVAL) {
        lastRender = now;
        renderFrame(now);
      }
      if (!prefersReducedMotion) rafId = requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Paint frame 0 immediately, then defer continuous animation loop past initial hydration
    renderFrame(performance.now());
    if (!prefersReducedMotion) {
      startTimerId = window.setTimeout(() => {
        rafId = requestAnimationFrame(tick);
      }, 120);
    }

    return () => {
      window.clearTimeout(startTimerId);
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (canvas.parentNode === container) container.removeChild(canvas);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 -z-20 pointer-events-none overflow-hidden select-none"
      style={{ transform: "translate3d(0, 0, 0)", willChange: "transform" }}
    />
  );
};
