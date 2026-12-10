"use client";

import React from "react";
import { Github, ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { SpecularPill } from "@/components/reactbits/SpecularPill";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import { Project } from "@/data/projects";

export const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <SpotlightCard className="group rounded-2xl border border-border p-6 sm:p-7 transition-colors duration-200 hover:border-foreground/30">
    <div className="relative z-10">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3.5">
          <SkeletonImage
            src={project.logo}
            alt={`${project.title} logo`}
            wrapperClassName="h-11 w-11 rounded-xl border border-border bg-surface flex items-center justify-center p-2 shrink-0"
            skeletonClassName="rounded-xl"
            className="h-full w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
          />
          <div>
            <h2 className="font-editorial italic text-2xl text-foreground leading-tight">
              {project.title}
            </h2>
            {project.stats && (
              <span className="font-mono text-[11px] text-foreground-secondary">
                {project.stats}
              </span>
            )}
          </div>
        </div>
      </div>

      <p className="text-[14.5px] leading-[1.7] text-foreground-secondary mb-5">
        {project.description}
      </p>

      <ul className="space-y-2 mb-5">
        {project.features.map((feature, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-foreground-secondary"
          >
            <span className="mt-2 h-1 w-1 rounded-full bg-foreground-secondary shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1.5 mb-6">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-border bg-surface/60 px-2.5 py-0.5 font-mono text-[11px] text-foreground-secondary"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-border">
        {project.github && (
          <SpecularPill href={project.github} external variant="ghost">
            <Github className="h-3.5 w-3.5" />
            Source
          </SpecularPill>
        )}
        {project.demo && (
          <SpecularPill href={project.demo} external variant="solid">
            Live demo
            <ArrowUpRight className="h-3.5 w-3.5" />
          </SpecularPill>
        )}
      </div>
    </div>
  </SpotlightCard>
);
