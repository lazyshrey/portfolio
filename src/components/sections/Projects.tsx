"use client";

import React from "react";
import { BlurText } from "@/components/reactbits/BlurText";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { projects } from "@/data/projects";

export const Projects: React.FC = () => (
  <section className="pt-32 pb-16 px-5">
    <div className="max-w-[740px] mx-auto">
      <div className="mb-10">
        <h1 className="font-editorial italic text-4xl sm:text-5xl tracking-tight text-foreground mb-3">
          <BlurText text="Projects" delay={0.04} />
        </h1>
        <p className="text-[15.5px] leading-[1.7] text-foreground-secondary max-w-[58ch]">
          A selection of products and systems blending resilient backends with
          focused, minimal interfaces.
        </p>
      </div>

      <div className="space-y-6">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  </section>
);
