"use client";

import React from "react";
import Navigation from "@/components/ui/Navigation";
import { Projects } from "@/components/sections/Projects";
import { Footer } from "@/components/sections/Footer";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen relative">
      <Navigation />

      <main className="relative z-10">
        <section id="projects">
          <Projects />
        </section>
        <section id="footer">
          <Footer />
        </section>
      </main>
    </div>
  );
}
