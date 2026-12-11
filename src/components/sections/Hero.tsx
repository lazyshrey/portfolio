"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Linkedin, Volume2 } from "lucide-react";
import { SiBuymeacoffee, SiGithub } from "react-icons/si";
import { Magnetic } from "@/components/reactbits/Magnetic";
import { SpecularPill } from "@/components/reactbits/SpecularPill";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import { FueledTagline } from "@/components/sections/FueledTagline";

export const Hero: React.FC<{ onOpenRadio?: () => void }> = ({
  onOpenRadio,
}) => {
  const enterRadioMode = () => {
    if (onOpenRadio) {
      onOpenRadio();
      return;
    }
    const target = document.getElementById("radio");
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="py-12 px-5">
      <div className="max-w-[680px] mx-auto">
        {/* Identity Header Row */}
        <div className="flex items-center gap-3.5 mb-10">
          <button
            type="button"
            onClick={enterRadioMode}
            aria-label="Enter radio player mode"
            title="Open radio player"
            className="group relative h-12 w-12 shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 cursor-pointer"
          >
            <SkeletonImage
              src="/avatar-duck.jpg"
              alt="Shrey Jaiswal"
              wrapperClassName="h-12 w-12 rounded-full border border-border bg-surface transition-transform duration-300 group-hover:scale-[1.03]"
              skeletonClassName="rounded-full"
              className="h-12 w-12 object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center rounded-full bg-background/75 backdrop-blur-sm border border-foreground/20 text-foreground opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 transition-all duration-200"
            >
              <Volume2 className="h-4 w-4" />
            </span>
          </button>
          <div>
            <h1 className="font-editorial italic text-2xl sm:text-[26px] leading-tight tracking-tight text-foreground">
              Shrey Jaiswal
            </h1>
            <p className="text-sm text-foreground-secondary leading-snug">
              Software Developer &amp; AI Systems Engineer
            </p>
          </div>
        </div>

        {/* Display Statement */}
        <div className="mb-6">
          <FueledTagline />
        </div>

        {/* Bio Copy */}
        <div className="space-y-4 text-[15.5px] leading-[1.7] text-foreground-secondary max-w-[62ch] mb-8">
          <p>
            Based in{" "}
            <span className="text-foreground font-medium">
              Prayagraj, India
            </span>{" "}
            — full-stack developer working across{" "}
            <span className="text-foreground font-medium">
              Tauri, Electron, Expo, Capacitor, and Next.js
            </span>{" "}
            to ship desktop apps, mobile clients, and scalable backends.
          </p>
          <p>
            Lately I&apos;ve been running local LLMs with Ollama and Unsloth,
            building low-latency NodeLink audio servers, and sharing my{" "}
            <Link href="/projects" prefetch={true} className="prose-link">
              projects
            </Link>{" "}
            and{" "}
            <Link href="/blog" prefetch={true} className="prose-link">
              technical notes
            </Link>{" "}
            alongside my{" "}
            <Link href="/experience" prefetch={true} className="prose-link">
              work history
            </Link>
            .
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <Magnetic strength={0.18}>
            <SpecularPill href="/projects" variant="solid">
              View projects
              <ArrowUpRight className="h-3.5 w-3.5" />
            </SpecularPill>
          </Magnetic>

          <Magnetic strength={0.18}>
            <SpecularPill href="mailto:5aprilshrey@gmail.com" variant="ghost">
              <Mail className="h-3.5 w-3.5" />
              Let&apos;s talk
            </SpecularPill>
          </Magnetic>

          <div className="flex items-center gap-2 sm:ml-auto">
            {[
              {
                icon: SiGithub,
                href: "https://github.com/lazyshrey",
                label: "GitHub",
              },
              {
                icon: Linkedin,
                href: "https://linkedin.com/in/lazyshrey",
                label: "LinkedIn",
              },
              {
                icon: SiBuymeacoffee,
                href: "https://payments.cashfree.com/forms/shrey",
                label: "Buy Me A Coffee",
              },
            ].map((social) => (
              <Magnetic key={social.label} strength={0.22}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/70 text-foreground-secondary hover:text-foreground hover:border-foreground/40 transition-colors"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
