"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeRippleToggle } from "@/components/reactbits/ThemeRippleToggle";
import { useRadio } from "@/components/radio/RadioContext";
import { clearBlogScrollRestore } from "@/lib/blogScrollState";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { setHomeMode } = useRadio();

  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLinkActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const activeHref = navItems.find((item) => isLinkActive(item.href))?.href ?? null;
  const isConnectActive = pathname.startsWith("/connect");

  // Measure horizontal-only pill coordinates relative to the navbar list container
  // so page scroll (window.scrollY) can never cause vertical/downside pill movement.
  useLayoutEffect(() => {
    const updatePill = () => {
      if (!activeHref) {
        setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }
      const target = itemRefs.current[activeHref];
      if (!target) return;
      setPill({
        left: target.offsetLeft,
        width: target.offsetWidth,
        visible: true,
      });
    };

    updatePill();
    window.addEventListener("resize", updatePill, { passive: true });
    return () => window.removeEventListener("resize", updatePill);
  }, [activeHref]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pt-4 pb-3 px-4 pointer-events-none transition-colors duration-300 ${
        scrolled
          ? "bg-gradient-to-b from-background/90 via-background/55 to-transparent"
          : ""
      }`}
    >
      <div className="max-w-[740px] mx-auto pointer-events-auto">
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between rounded-full border px-4 py-2 transition-all duration-300 ${
            scrolled
              ? "border-border bg-background/80 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.35)]"
              : "border-border/70 bg-background/70 backdrop-blur-sm"
          }`}
        >
          <Link
            href="/"
            prefetch={true}
            onClick={() => {
              setIsOpen(false);
              setHomeMode("hero");
            }}
            className="font-editorial italic text-xl tracking-tight text-foreground pl-1.5 hover:opacity-75 transition-opacity"
          >
            shrey
          </Link>

          <div ref={listRef} className="relative hidden md:flex items-center gap-1">
            {pill.visible && (
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{
                  x: pill.left,
                  width: pill.width,
                  opacity: 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 440,
                  damping: 34,
                  mass: 0.7,
                }}
                style={{ willChange: "transform, width" }}
                className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full bg-surface border border-border"
              />
            )}

            {navItems.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  ref={(el) => {
                    itemRefs.current[item.href] = el;
                  }}
                  href={item.href}
                  prefetch={true}
                  onClick={() => {
                    if (item.href === "/") setHomeMode("hero");
                    if (item.href === "/blog") clearBlogScrollRestore();
                  }}
                  className={`relative z-10 px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 rounded-full ${
                    active
                      ? "text-foreground"
                      : "text-foreground-secondary hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/connect"
              prefetch={true}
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
                      prefetch={true}
                      onClick={() => {
                        setIsOpen(false);
                        if (item.href === "/") setHomeMode("hero");
                        if (item.href === "/blog") clearBlogScrollRestore();
                      }}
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
                  prefetch={true}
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
