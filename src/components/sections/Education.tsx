"use client";

import React from "react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";

interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: "Completed" | "Pursuing";
  description: string;
}

const educationData: EducationItem[] = [
  {
    degree: "Master of Computer Applications",
    institution: "Manipal University Jaipur",
    period: "2026 - 2028",
    status: "Pursuing",
    description:
      "Pursuing advanced studies in computer applications, with a deep focus on cloud architecture, machine learning integrations, advanced software engineering, and systems development.",
  },
  {
    degree: "Bachelor of Computer Applications",
    institution: "United University, Prayagraj",
    period: "2023 - 2026",
    status: "Completed",
    description:
      "Completed a comprehensive computer science education with a profound focus on modern software engineering paradigms, distributed architectures, and scalable web technologies.",
  },
];

export const Education: React.FC = () => {
  return (
    <section className="py-12 px-5">
      <div className="max-w-[680px] mx-auto">
        <div className="mb-6">
          <h2 className="font-editorial italic text-2xl text-foreground mb-1">
            Education
          </h2>
          <p className="text-sm text-foreground-secondary">
            Academic foundations in computer science and systems.
          </p>
        </div>

        <div className="space-y-4">
          {educationData.map((edu) => (
            <SpotlightCard
              key={edu.degree}
              className="rounded-2xl border border-border p-5 sm:p-6"
            >
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                  <h3 className="text-base font-medium text-foreground">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-xs text-foreground-secondary">
                      {edu.period}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium border ${
                        edu.status === "Completed"
                          ? "bg-foreground text-background border-foreground"
                          : "bg-surface text-foreground-secondary border-border"
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>
                </div>

                <p className="text-sm font-medium text-foreground-secondary mb-3">
                  {edu.institution}
                </p>

                <p className="text-[14px] leading-[1.65] text-foreground-secondary">
                  {edu.description}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
