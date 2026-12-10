"use client";

import React from "react";
import Link from "next/link";

interface SpecularPillProps {
  href?: string;
  onClick?: () => void;
  external?: boolean;
  children: React.ReactNode;
  variant?: "solid" | "ghost";
  className?: string;
}

/**
 * Minimal monochrome pill button with subtle specular hover sweep.
 */
export const SpecularPill: React.FC<SpecularPillProps> = ({
  href,
  onClick,
  external = false,
  children,
  variant = "ghost",
  className = "",
}) => {
  const baseStyles =
    variant === "solid"
      ? "bg-foreground text-background border-foreground hover:opacity-90"
      : "bg-surface/75 text-foreground border-border hover:border-foreground/40 hover:bg-surface";

  const sharedClass = `specular-pill relative overflow-hidden inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium tracking-tight transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 ${baseStyles} ${className}`;

  if (href) {
    if (external || href.startsWith("mailto:") || href.startsWith("http")) {
      return (
        <a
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
      <Link href={href} prefetch={true} className={sharedClass}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClass}>
      {children}
    </button>
  );
};
