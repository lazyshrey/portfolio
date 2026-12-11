import React from "react";
import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Projects | Shrey Jaiswal — MeshPilot, Melofy, Chroma AI",
  description:
    "Software products built by Shrey Jaiswal (Prayagraj, India), including MeshPilot, Melofy YouTube audio CDN infrastructure, Meowuwu, Chroma AI, and Hollow Knight Android.",
  alternates: {
    canonical: "https://lazyshrey.in/projects",
  },
  openGraph: {
    title: "Projects | Shrey Jaiswal",
    description:
      "Featured software engineered by Shrey Jaiswal (Prayagraj, India): MeshPilot, Melofy, Meowuwu, Chroma AI, and Hollow Knight Android.",
    url: "https://lazyshrey.in/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen relative">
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
