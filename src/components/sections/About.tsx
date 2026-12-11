"use client";

import React from "react";
import { Server, Brain, Rocket } from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { BlurText } from "@/components/reactbits/BlurText";

export const About: React.FC = () => {
  return (
    <section className="pt-32 pb-12 px-5">
      <div className="max-w-[680px] mx-auto">
        <div className="mb-10">
          <h1 className="font-editorial italic text-4xl sm:text-5xl tracking-tight text-foreground mb-3">
            <BlurText text="About" delay={0.04} />
          </h1>
          <p className="text-[15.5px] leading-[1.7] text-foreground-secondary max-w-[60ch]">
            I engineer software applications and systems that solve real-world
            problems, focusing on clarity, robust architecture, and frictionless
            user experiences.
          </p>
        </div>

        {/* Main Bio Block */}
        <SpotlightCard className="rounded-2xl border border-border p-6 sm:p-8 mb-6">
          <div className="relative z-10 space-y-5">
            <h2 className="font-editorial italic text-2xl text-foreground">
              Software Engineering
            </h2>

            <div className="space-y-4 text-[15px] leading-[1.7] text-foreground-secondary">
              <p>
                Hi, I&apos;m{" "}
                <span className="text-foreground font-medium">
                  Shrey Jaiswal
                </span>
                , a software developer based in{" "}
                <span className="text-foreground font-medium">
                  Prayagraj, India
                </span>
                . I spend my time engineering cross-platform software systems
                across desktop, mobile, and web leveraging{" "}
                <span className="text-foreground font-medium">
                  Tauri, Electron, Capacitor, Expo
                </span>
                , and the{" "}
                <span className="text-foreground font-medium">MERN stack</span>.
              </p>
              <p>
                I believe that exceptional software doesn&apos;t just work—it
                flows. I focus on building high-performance native experiences,
                clean web interfaces, and scalable architectures that deliver
                seamless end-user performance.
              </p>
              <p>
                Currently pushing boundaries in{" "}
                <span className="text-foreground font-medium">Applied AI</span>,
                creating intelligent automations and orchestrating LLM
                toolchains to solve real-world problems.
              </p>
            </div>

            {/* Quiet Monochrome Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-border">
              {[
                { value: "3+ yrs", label: "Experience" },
                { value: "10+ projects", label: "Shipped" },
                { value: "Open source", label: "Contributor" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-editorial italic text-xl sm:text-2xl text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs text-foreground-secondary mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Three Focus Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              icon: Server,
              title: "DevOps",
              body: "Configuring and maintaining Linux-based home lab servers, optimizing deployment pipelines, and managing self-hosted infrastructure.",
            },
            {
              icon: Brain,
              title: "AI & ML",
              body: "Experimenting with open-source LLMs, fine-tuning models, and orchestrating modern neural workloads in self-hosted environments.",
            },
            {
              icon: Rocket,
              title: "Evolution",
              body: "Staying close to the frontier—Next.js Server Components, LLM orchestration, and Cloud—so the toolkit stays sharp.",
            },
          ].map((pillar) => (
            <SpotlightCard
              key={pillar.title}
              className="rounded-xl border border-border p-5"
            >
              <div className="relative z-10">
                <pillar.icon className="h-4 w-4 text-foreground-secondary mb-3" />
                <h3 className="text-sm font-medium text-foreground mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-foreground-secondary">
                  {pillar.body}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
