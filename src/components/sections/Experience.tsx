"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { BlurText } from "@/components/reactbits/BlurText";

const experiences = [
  {
    id: 1,
    role: "Backend Developer Intern",
    company: "Digisec",
    location: "Noida, IN",
    period: "Nov 2024 - Mar 2025",
    description:
      "Developed and maintained scalable backend systems using Node.js and Express.js, serving thousands of users with high performance and reliability.",
    achievements: [
      "Built RESTful APIs and microservices architecture",
      "Optimized database queries and improved system performance by 40%",
      "Implemented security best practices and data protection measures",
      "Collaborated with cross-functional teams in an agile development environment",
    ],
  },
  {
    id: 2,
    role: "Full Stack React Developer",
    company: "Freelance",
    location: "Remote",
    period: "2023 - Present",
    description:
      "Designing and building web applications for clients, focusing on responsive architecture and smooth, interactive interfaces.",
    achievements: [
      "Created animated, high-performance web experiences using React and Framer Motion",
      "Built responsive designs that work cleanly across desktop and mobile devices",
      "Integrated complex APIs and third-party services",
    ],
  },
  {
    id: 3,
    role: "Open Source Contributor (MediaWiki & MetaWiki)",
    company: "Wikimedia Foundation · Road to Wiki Program",
    location: "Remote",
    period: "Aug 2025 - Present",
    description:
      "Open-source contributor in the Wikimedia Road to Wiki program, contributing upstream patches and documentation across MediaWiki and MetaWiki repositories.",
    achievements: [],
    link: {
      label: "View Gerrit dashboard",
      href: "https://gerrit.wikimedia.org/r/q/owner:5aprilshrey@gmail.com",
    },
  },
];

export const Experience: React.FC = () => {
  return (
    <section className="pt-32 pb-8 px-5">
      <div className="max-w-[680px] mx-auto">
        <div className="mb-10">
          <h1 className="font-editorial italic text-4xl sm:text-5xl tracking-tight text-foreground mb-3">
            <BlurText text="Experience" delay={0.04} />
          </h1>
          <p className="text-[15.5px] leading-[1.7] text-foreground-secondary max-w-[58ch]">
            Professional roles and engineering work shipping reliable products
            and backend systems.
          </p>
        </div>

        <div className="space-y-5">
          {experiences.map((exp) => (
            <SpotlightCard
              key={exp.id}
              className="rounded-2xl border border-border p-6 sm:p-7"
            >
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-4 border-b border-border">
                  <div>
                    <h2 className="text-lg font-medium text-foreground">
                      {exp.role}
                    </h2>
                    <p className="text-sm text-foreground-secondary mt-0.5">
                      {exp.company} — {exp.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-foreground-secondary shrink-0">
                    {exp.period}
                  </span>
                </div>

                <p className="text-[14.5px] leading-[1.65] text-foreground-secondary">
                  {exp.description}
                </p>

                {exp.achievements.length > 0 && (
                  <ul className="space-y-2.5 mt-5">
                    {exp.achievements.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-[13.5px] leading-relaxed text-foreground-secondary"
                      >
                        <span className="mt-2 h-1 w-1 rounded-full bg-foreground-secondary shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {"link" in exp && exp.link && (
                  <div className="pt-4 mt-5 border-t border-border">
                    <a
                      href={exp.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground-secondary hover:text-foreground transition-colors"
                    >
                      <span>{exp.link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
