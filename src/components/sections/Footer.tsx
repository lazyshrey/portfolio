"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Github, Linkedin } from "lucide-react";
import { SiDiscord, SiX } from "react-icons/si";

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    const lenis = (window as unknown as { lenisInstance?: { scrollTo: (t: number) => void } }).lenisInstance;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="py-12 px-5 mt-8">
      <div className="max-w-[680px] mx-auto border-t border-border pt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 text-xs text-foreground-secondary">
            <span>Engineered by</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="font-editorial italic text-base text-foreground hover:opacity-75 transition-opacity"
            >
              Shrey Jaiswal
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-foreground-secondary">
            {[
              { label: "Home", href: "/" },
              { label: "About", href: "/about" },
              { label: "Experience", href: "/experience" },
              { label: "Projects", href: "/projects" },
              { label: "Blog", href: "/blog" },
              { label: "Connect", href: "/connect" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={true}
                className="hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 text-xs text-foreground-secondary">
          <span className="font-mono">
            © {year} Shrey Jaiswal · Prayagraj, IN
          </span>

          <div className="flex items-center gap-2">
            {[
              { icon: Github, href: "https://github.com/lazyshrey", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com/in/lazyshrey", label: "LinkedIn" },
              { icon: SiX, href: "https://x.com/lazy_shrey", label: "X" },
              { icon: SiDiscord, href: "https://discord.gg/ZVCB8EnRX2", label: "Discord" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground-secondary hover:text-foreground hover:border-foreground/40 transition-colors"
              >
                <social.icon className="h-3.5 w-3.5" />
              </a>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-foreground hover:border-foreground/40 transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
