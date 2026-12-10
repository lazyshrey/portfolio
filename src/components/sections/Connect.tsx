"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ContactForm } from "@/components/sections/ContactForm";
import { platforms } from "@/components/sections/connectData";

export const Connect: React.FC = () => (
  <div className="pt-32 sm:pt-36 pb-16 px-5">
    <div className="max-w-[680px] mx-auto">
      <div className="mb-10">
        <h1 className="font-editorial italic text-4xl sm:text-5xl tracking-tight text-foreground mb-3 leading-[1.12]">
          <BlurText text="Connect" delay={0.04} />
        </h1>
        <p className="text-[15.5px] leading-[1.7] text-foreground-secondary max-w-[58ch]">
          Let&apos;s build systems, talk servers, or discuss AI tooling.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
        {platforms.map((platform) => (
          <a
            key={platform.name}
            href={platform.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 rounded-xl"
          >
            <SpotlightCard className="h-full rounded-xl border border-border p-4 transition-colors duration-200 group-hover:border-foreground/35">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2 text-foreground">
                    <span className="text-foreground-secondary group-hover:text-foreground transition-colors">
                      {platform.icon}
                    </span>
                    <span className="text-sm font-medium">{platform.name}</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-foreground-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="font-mono text-[11px] text-foreground-secondary mb-1.5">
                  {platform.handle}
                </p>
                <p className="text-[13px] leading-relaxed text-foreground-secondary">
                  {platform.description}
                </p>
              </div>
            </SpotlightCard>
          </a>
        ))}
      </div>

      <ContactForm />
    </div>
  </div>
);
