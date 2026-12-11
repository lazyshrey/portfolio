import React from "react";
import type { Metadata } from "next";
import { Experience } from "@/components/sections/Experience";
import { TechStack } from "@/components/sections/TechStack";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Experience | Shrey Jaiswal — Full Stack, AI Systems & Wikimedia OSS",
  description:
    "Engineering experience of Shrey Jaiswal (Prayagraj, India), including Backend Intern at Digisec, Open Source Contributor to MediaWiki & MetaWiki via Road to Wiki, and Freelance Full Stack builds.",
  alternates: {
    canonical: "https://lazyshrey.in/experience",
  },
  openGraph: {
    title: "Experience | Shrey Jaiswal — Full Stack, AI & Wikimedia OSS",
    description:
      "Work timeline of Shrey Jaiswal (Prayagraj, India), including Backend Developer Intern at Digisec and MediaWiki/MetaWiki open-source contributions in the Road to Wiki program.",
    url: "https://lazyshrey.in/experience",
  },
};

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
