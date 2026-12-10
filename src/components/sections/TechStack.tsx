"use client";

import React from "react";
import { techRow1, techRow2 } from "@/components/sections/techData";

const TechPill = ({ tech }: { tech: { name: string; icon: React.ReactNode } }) => (
  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/75 backdrop-blur-sm px-3.5 py-1.5 text-[13px] font-medium text-foreground shrink-0 hover:border-foreground/40 transition-colors">
    <span className="text-foreground-secondary">{tech.icon}</span>
    <span>{tech.name}</span>
  </div>
);

export const TechStack: React.FC = () => (
  <section className="py-12 px-5">
    <div className="max-w-[680px] mx-auto">
      <div className="mb-5">
        <h2 className="font-editorial italic text-xl text-foreground mb-1.5">
          Stack
        </h2>
        <p className="text-sm text-foreground-secondary max-w-[55ch]">
          A comprehensive suite of modern tools and frameworks to engineer
          resilient, scalable systems.
        </p>
      </div>

      <div
        className="space-y-3 overflow-hidden py-1"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="group flex overflow-hidden">
          <div className="marquee-track gap-2.5 pr-2.5 animate-marquee-left group-hover:[animation-play-state:paused]">
            {[...techRow1, ...techRow1].map((tech, index) => (
              <TechPill key={`r1-${tech.name}-${index}`} tech={tech} />
            ))}
          </div>
        </div>

        <div className="group flex overflow-hidden">
          <div className="marquee-track gap-2.5 pr-2.5 animate-marquee-right group-hover:[animation-play-state:paused]">
            {[...techRow2, ...techRow2].map((tech, index) => (
              <TechPill key={`r2-${tech.name}-${index}`} tech={tech} />
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
