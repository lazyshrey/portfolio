"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Linkedin } from "lucide-react";
import { SiBuymeacoffee, SiGithub } from "react-icons/si";
import { BlurText } from "@/components/reactbits/BlurText";
import { Magnetic } from "@/components/reactbits/Magnetic";
import { SpecularPill } from "@/components/reactbits/SpecularPill";
import { SkeletonImage } from "@/components/ui/SkeletonImage";

export const Hero: React.FC = () => {
  return (
    <section className="pt-28 pb-16 px-5">
      <div className="max-w-[680px] mx-auto">
        {/* Identity Header Row */}
        <div className="flex items-center gap-3.5 mb-10">
          <SkeletonImage
            src="/avatar-duck.jpg"
            alt="Shrey Jaiswal"
            wrapperClassName="h-12 w-12 shrink-0 rounded-full border border-border bg-surface"
            skeletonClassName="rounded-full"
            className="h-12 w-12 object-cover"
          />
          <div>
            <h1 className="font-editorial italic text-2xl sm:text-[26px] leading-tight tracking-tight text-foreground">
              Shrey Jaiswal
            </h1>
            <p className="text-sm text-foreground-secondary leading-snug">
              Software Developer &amp; AI Systems Engineer
            </p>
          </div>
        </div>

        {/* Display Statement with React Bits BlurText */}
        <div className="mb-6">
          <p className="font-editorial text-4xl sm:text-5xl leading-[1.08] tracking-tight text-foreground">
            <BlurText text="Fueled by coffee & code." delay={0.05} stepDelay={0.055} />
          </p>
        </div>

        {/* Bio Copy */}
        <div className="space-y-4 text-[15.5px] leading-[1.7] text-foreground-secondary max-w-[62ch] mb-8">
          <p>
            I build cross-platform software applications and systems across{" "}
            <span className="text-foreground font-medium">
              Tauri, Electron, Expo, Capacitor, and Next.js
            </span>
            , focusing on clean architecture and unhurried performance.
          </p>
          <p>
            Lately I&apos;ve been engineering{" "}
            <Link href="/projects" className="prose-link">
              applied AI workflows
            </Link>{" "}
            with local LLM orchestration (Ollama, Unsloth, Groq) alongside
            self-hosted Linux infrastructure—detailed in my{" "}
            <Link href="/blog" className="prose-link">
              writing
            </Link>{" "}
            and{" "}
            <Link href="/experience" className="prose-link">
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

          <div className="flex items-center gap-2 ml-auto">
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
    </section>
  );
};
