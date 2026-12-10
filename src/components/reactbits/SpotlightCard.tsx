"use client";

import React, { useRef } from "react";
import { useLiquidGlassRef } from "@/components/reactbits/useLiquidGlassRef";
import { LiquidGlassConfig } from "@/components/reactbits/LiquidGlassContext";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glassConfig?: LiquidGlassConfig;
}

const DEFAULT_CARD_GLASS: LiquidGlassConfig = {
  cornerRadius: 16,
  zRadius: 22,
  blurAmount: 0.4,
  refraction: 0.62,
  chromAberration: 0.04,
  edgeHighlight: 0.15,
  specular: 0.35,
  fresnel: 0.85,
  shadowOpacity: 0.12,
  shadowSpread: 12,
  tintStrength: 0.12,
};

/**
 * React Bits SpotlightCard upgraded with hardware-accelerated WebGL Liquid Glass
 * on supported GPU-accelerated browsers, with clean frosted CSS fallback.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = "",
  glassConfig,
  ...rest
}) => {
  const { ref: glassRef, isWebglGlassActive } = useLiquidGlassRef<HTMLDivElement>(
    glassConfig ?? DEFAULT_CARD_GLASS,
    true
  );
  const rafRef = useRef<number | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = glassRef.current;
    if (!el) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${clientX - rect.left}px`);
      el.style.setProperty("--spot-y", `${clientY - rect.top}px`);
    });
  };

  return (
    <div
      ref={glassRef}
      data-webgl-glass={isWebglGlassActive ? "true" : undefined}
      onPointerMove={handlePointerMove}
      className={`spotlight-card liquid-glass-rim relative overflow-hidden ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};
