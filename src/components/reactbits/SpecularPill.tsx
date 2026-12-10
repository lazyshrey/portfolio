"use client";

import React from "react";
import Link from "next/link";
import { useLiquidGlassRef } from "@/components/reactbits/useLiquidGlassRef";
import { LiquidGlassConfig } from "@/components/reactbits/LiquidGlassContext";

interface SpecularPillProps {
  href?: string;
  onClick?: () => void;
  external?: boolean;
  children: React.ReactNode;
  variant?: "solid" | "ghost";
  className?: string;
}

const PILL_GLASS_CONFIG: LiquidGlassConfig = {
  cornerRadius: 999,
  zRadius: 18,
  blurAmount: 0.28,
  refraction: 0.7,
  chromAberration: 0.055,
  edgeHighlight: 0.18,
  specular: 0.45,
  fresnel: 0.9,
  shadowOpacity: 0.14,
  shadowSpread: 10,
  tintStrength: 0.1,
};

/**
 * React Bits Specular Button / Liquid Glass Pill.
 * Uses hardware-accelerated WebGL Liquid Glass refraction for ghost pills when GPU-accelerated.
 */
export const SpecularPill: React.FC<SpecularPillProps> = ({
  href,
  onClick,
  external = false,
  children,
  variant = "ghost",
  className = "",
}) => {
  const isGhost = variant === "ghost";
  const { ref: anchorGlassRef, isWebglGlassActive } = useLiquidGlassRef<HTMLAnchorElement>(
    PILL_GLASS_CONFIG,
    isGhost && Boolean(href)
  );
  const { ref: buttonGlassRef, isWebglGlassActive: isButtonGlassActive } =
    useLiquidGlassRef<HTMLButtonElement>(PILL_GLASS_CONFIG, isGhost && !href);

  const glassActive = href ? isWebglGlassActive : isButtonGlassActive;

  const baseStyles =
    variant === "solid"
      ? "bg-foreground text-background border-foreground hover:opacity-90"
      : glassActive
      ? "text-foreground border-foreground/15 hover:border-foreground/35 liquid-glass-rim"
      : "bg-surface/75 backdrop-blur-md text-foreground border-border hover:border-foreground/40 hover:bg-surface";

  const sharedClass = `specular-pill relative overflow-hidden inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium tracking-tight transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 ${baseStyles} ${className}`;

  if (href) {
    if (external || href.startsWith("mailto:") || href.startsWith("http")) {
      return (
        <a
          ref={anchorGlassRef}
          data-webgl-glass={glassActive ? "true" : undefined}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={sharedClass}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        ref={anchorGlassRef}
        data-webgl-glass={glassActive ? "true" : undefined}
        href={href}
        className={sharedClass}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={buttonGlassRef}
      data-webgl-glass={glassActive ? "true" : undefined}
      type="button"
      onClick={onClick}
      className={sharedClass}
    >
      {children}
    </button>
  );
};
