"use client";

import React from "react";
import { Experience } from "@/components/sections/Experience";
import { TechStack } from "@/components/sections/TechStack";
import { Footer } from "@/components/sections/Footer";

export default function ExperiencePage() {
  return (
    <div className="min-h-screen relative">
      <main className="relative z-10">
        <section id="experience">
          <Experience />
        </section>
        <section id="tech-stack">
          <TechStack />
        </section>
        <section id="footer">
          <Footer />
        </section>
      </main>
    </div>
  );
}
