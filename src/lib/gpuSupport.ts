"use client";

import { useEffect, useState } from "react";

export interface GpuSupportState {
  ready: boolean;
  hardwareAccelerated: boolean;
  webglGlass: boolean;
  svgBackdropRefraction: boolean;
}

const SOFTWARE_RENDERERS = [
  "swiftshader",
  "llvmpipe",
  "softpipe",
  "software",
  "microsoft basic render",
  "mesa offscreen",
];

/**
 * Detects whether true GPU hardware acceleration is active and which
 * Liquid Glass rendering paths are supported in the current browser.
 */
export function detectLiquidGlassSupport(): Omit<GpuSupportState, "ready"> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return {
      hardwareAccelerated: false,
      webglGlass: false,
      svgBackdropRefraction: false,
    };
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let hardwareAccelerated = false;

  try {
    const testCanvas = document.createElement("canvas");
    const gl =
      (testCanvas.getContext("webgl", {
        failIfMajorPerformanceCaveat: true,
      }) as WebGLRenderingContext | null) ||
      (testCanvas.getContext("experimental-webgl", {
        failIfMajorPerformanceCaveat: true,
      }) as WebGLRenderingContext | null);

    if (gl) {
      hardwareAccelerated = true;
      const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
      if (debugInfo) {
        const renderer = String(
          gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || ""
        ).toLowerCase();
        if (SOFTWARE_RENDERERS.some((sw) => renderer.includes(sw))) {
          hardwareAccelerated = false;
        }
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
  } catch {
    hardwareAccelerated = false;
  }

  const ua = navigator.userAgent || "";
  const isChromium =
    /Chrome|Chromium|Edg|Brave|Arc|OPR/i.test(ua) && !/Firefox/i.test(ua);
  const supportsBackdrop =
    typeof CSS !== "undefined" &&
    (CSS.supports("backdrop-filter", "blur(1px)") ||
      CSS.supports("-webkit-backdrop-filter", "blur(1px)"));

  return {
    hardwareAccelerated,
    webglGlass: hardwareAccelerated && !prefersReducedMotion,
    svgBackdropRefraction: hardwareAccelerated && isChromium && supportsBackdrop,
  };
}

export function useLiquidGlassSupport(): GpuSupportState {
  const [state, setState] = useState<GpuSupportState>({
    ready: false,
    hardwareAccelerated: false,
    webglGlass: false,
    svgBackdropRefraction: false,
  });

  useEffect(() => {
    const detected = detectLiquidGlassSupport();
    setState({ ready: true, ...detected });
  }, []);

  return state;
}
