"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  clearBlogScrollRestore,
  hasPendingBlogRestore,
} from "@/lib/blogScrollState";

interface SmoothScrollProps {
  children: React.ReactNode;
}

export const SmoothScroll: React.FC<SmoothScrollProps> = ({ children }) => {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let lenis: Lenis | null = null;
    let rafId = 0;
    let initTimer = 0;
    let isVisible = !document.hidden;

    const raf = (time: number) => {
      if (isVisible && lenis) {
        lenis.raf(time);
      }
      rafId = requestAnimationFrame(raf);
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Defer Lenis startup briefly so initial paint & hydration run uncontested
    initTimer = window.setTimeout(() => {
      lenis = new Lenis({
        duration: 0.72,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.4,
      });

      (window as unknown as { lenisInstance?: Lenis | null }).lenisInstance = lenis;
      rafId = requestAnimationFrame(raf);
    }, 90);

    return () => {
      window.clearTimeout(initTimer);
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      lenis?.destroy();
      (window as unknown as { lenisInstance?: Lenis | null }).lenisInstance = null;
    };
  }, []);

  useEffect(() => {
    const prevPath = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    // Clear /blog scroll snapshot when leaving /blog for a non-article route
    if (prevPath === "/blog" && !pathname.startsWith("/blog/")) {
      clearBlogScrollRestore();
    }

    const lenis = (window as unknown as { lenisInstance?: Lenis | null }).lenisInstance;

    // Preserve saved scroll position when returning to /blog from an article
    if (
      pathname === "/blog" &&
      prevPath.startsWith("/blog/") &&
      hasPendingBlogRestore()
    ) {
      lenis?.resize();
      return;
    }

    window.scrollTo(0, 0);
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
      lenis.resize();
    }
  }, [pathname]);

  return <>{children}</>;
};

export default SmoothScroll;
