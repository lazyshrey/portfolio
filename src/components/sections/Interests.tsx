"use client";

import React from "react";
import { Music, Gamepad2, Brain, Coffee, Camera, BookOpen } from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";

const interests = [
  {
    name: "Guitar",
    icon: Music,
    description:
      "Composing melodies and exploring the intricacies of acoustics and rhythm.",
  },
  {
    name: "Gaming",
    icon: Gamepad2,
    description: "Immersing in grand strategy and competitive mechanics.",
  },
  {
    name: "AI Automation",
    icon: Brain,
    description:
      "Orchestrating agents and experimenting with bleeding-edge LLM models.",
  },
  {
    name: "Specialty Coffee",
    icon: Coffee,
    description:
      "The science of extraction and the ultimate fuel for engineering.",
  },
  {
    name: "Photography",
    icon: Camera,
    description:
      "Capturing light, framing narratives, and observing the extraordinary.",
  },
  {
    name: "Deep Learning",
    icon: BookOpen,
    description:
      "Constantly absorbing new paradigms, from philosophy to quantum computing.",
  },
];

export const Interests: React.FC = () => {
  return (
    <section className="py-12 px-5">
      <div className="max-w-[680px] mx-auto">
        <div className="mb-6">
          <h2 className="font-editorial italic text-2xl text-foreground mb-1">
            Interests
          </h2>
          <p className="text-sm text-foreground-secondary">
            Pursuits off the keyboard that keep perspective sharp.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {interests.map((interest) => (
            <SpotlightCard
              key={interest.name}
              className="rounded-xl border border-border p-5"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-2.5 mb-2">
                  <interest.icon className="h-4 w-4 text-foreground-secondary" />
                  <h3 className="text-sm font-medium text-foreground">
                    {interest.name}
                  </h3>
                </div>
                <p className="text-[13px] leading-relaxed text-foreground-secondary">
                  {interest.description}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
