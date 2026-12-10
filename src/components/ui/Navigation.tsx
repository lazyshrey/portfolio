"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeRippleToggle } from "@/components/reactbits/ThemeRippleToggle";
import { useLiquidGlassContext } from "@/components/reactbits/LiquidGlassContext";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
];

/**
 * Generates a smooth pill-edge optical bevel displacement map (R=dx, G=dy)
 * for Chromium's hardware-accelerated `backdrop-filter: url(#liquid-glass-nav)`.
 */
function createPillBevelMapDataUrl(w = 256, h = 64): string {
  if (typeof document === "undefined") return "";
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const img = ctx.createImageData(w, h);
  const data = img.data;
  const halfW = w * 0.5;
  const halfH = h * 0.5;
  const r = halfH;
  const bevel = 14;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x - halfW;
      const py = y - halfH;
      const qx = Math.abs(px) - (halfW - r);
      const qy = Math.abs(py) - (halfH - r);
      const sdf =
        Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) +
        Math.min(Math.max(qx, qy), 0) -
        r;
      const distIn = Math.max(-sdf, 0);

      let dx = 0;
      let dy = 0;
      if (distIn < bevel) {
        const t = 1 - distIn / bevel;
        const mag = Math.pow(t, 1.5);
        const len = Math.hypot(px, py) || 1;
        dx = (px / len) * mag;
        dy = (py / len) * mag;
      }

      const idx = (y * w + x) * 4;
      data[idx] = Math.round(128 + dx * 127);
      data[idx + 1] = Math.round(128 + dy * 127);
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL("image/png");
}

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const glassCtx = useLiquidGlassContext();
  const [bevelMapUrl, setBevelMapUrl] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const svgRefraction = Boolean(glassCtx?.support.svgBackdropRefraction);
  const hwAccel = Boolean(glassCtx?.support.hardwareAccelerated);

  useEffect(() => {
    if (svgRefraction && !bevelMapUrl) {
      setBevelMapUrl(createPillBevelMapDataUrl());
    }
  }, [svgRefraction, bevelMapUrl]);

  const navStyle = useMemo<React.CSSProperties>(() => {
    if (svgRefraction && bevelMapUrl) {
      return {
        backdropFilter: "url(#liquid-glass-nav-refract) blur(12px) saturate(1.3)",
        WebkitBackdropFilter: "url(#liquid-glass-nav-refract) blur(12px) saturate(1.3)",
      };
    }
    if (hwAccel) {
      return {
        backdropFilter: "blur(18px) saturate(1.35)",
        WebkitBackdropFilter: "blur(18px) saturate(1.35)",
      };
    }
    return {};
  }, [svgRefraction, bevelMapUrl, hwAccel]);

  const isLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const isConnectActive = pathname.startsWith("/connect");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pt-4 pb-3 px-4 pointer-events-none transition-colors duration-300 ${
        scrolled
          ? "bg-gradient-to-b from-background/90 via-background/55 to-transparent"
          : ""
      }`}
    >
      {svgRefraction && bevelMapUrl && (
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          className="absolute pointer-events-none"
        >
          <defs>
            <filter
              id="liquid-glass-nav-refract"
              x="-5%"
              y="-5%"
              width="110%"
              height="110%"
              colorInterpolationFilters="sRGB"
            >
              <feImage
                href={bevelMapUrl}
                preserveAspectRatio="none"
                result="bevelMap"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="bevelMap"
                scale="14"
                xChannelSelector="R"
                yChannelSelector="G"
                result="refracted"
              />
            </filter>
          </defs>
        </svg>
      )}

      <div className="max-w-[740px] mx-auto pointer-events-auto">
        <nav
          aria-label="Primary"
          style={navStyle}
          className={`liquid-glass-rim flex items-center justify-between rounded-full border px-4 py-2 transition-all duration-300 ${
            hwAccel
              ? "border-foreground/15 bg-background/45 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_34px_rgba(0,0,0,0.45)]"
              : "border-border bg-background/90 shadow-sm"
          }`}
        >
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="font-editorial italic text-xl tracking-tight text-foreground pl-1.5 hover:opacity-75 transition-opacity"
          >
            shrey
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 rounded-full ${
                    active
                      ? "text-foreground"
                      : "text-foreground-secondary hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-surface/80 border border-border -z-10"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/connect"
              onClick={() => setIsOpen(false)}
              className={`hidden md:inline-flex items-center justify-center rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 active:scale-[0.98] ${
                isConnectActive
                  ? "bg-primary text-primary-foreground ring-2 ring-primary/30"
                  : "bg-primary text-primary-foreground hover:opacity-90"
              }`}
            >
              Connect
            </Link>

            <ThemeRippleToggle />

            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface/80 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden mt-2 rounded-2xl border border-border bg-background/95 backdrop-blur-md p-2 shadow-lg"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const active = isLinkActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        active
                          ? "bg-surface text-foreground border border-border"
                          : "text-foreground-secondary hover:text-foreground hover:bg-surface/60"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/connect"
                  onClick={() => setIsOpen(false)}
                  className="mt-1 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-primary text-primary-foreground text-center hover:opacity-90 transition-opacity"
                >
                  Connect
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navigation;
