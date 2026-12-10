"use client";

import { useEffect, useId, useRef } from "react";
import {
  LiquidGlassConfig,
  useLiquidGlassContext,
} from "@/components/reactbits/LiquidGlassContext";

/**
 * Registers an element with the hardware-accelerated WebGL Liquid Glass layer
 * when GPU acceleration is active in the user's browser.
 */
export function useLiquidGlassRef<T extends HTMLElement = HTMLDivElement>(
  config?: LiquidGlassConfig,
  enabled = true
) {
  const ref = useRef<T>(null);
  const id = useId();
  const ctx = useLiquidGlassContext();
  const isActive = Boolean(enabled && ctx?.support.webglGlass);
  const configKey = JSON.stringify(config || {});

  useEffect(() => {
    const el = ref.current;
    if (!el || !ctx || !isActive) return;

    ctx.register(id, el, config);
    return () => ctx.unregister(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx, id, isActive, configKey]);

  return { ref, isWebglGlassActive: isActive };
}
