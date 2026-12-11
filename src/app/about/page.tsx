import React from "react";
import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Interests } from "@/components/sections/Interests";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "About | Shrey Jaiswal — Software Developer in Prayagraj",
  description:
    "Learn about Shrey Jaiswal (lazyshrey), a software engineer and Wikimedia open-source contributor (MediaWiki & MetaWiki via Road to Wiki) based in Prayagraj, Uttar Pradesh, India.",
  alternates: {
    canonical: "https://lazyshrey.in/about",
  },
  openGraph: {
    title: "About Shrey Jaiswal — Software Developer in Prayagraj",
    description:
      "Software developer, AI systems engineer, and MediaWiki/MetaWiki open-source contributor based in Prayagraj, India.",
    url: "https://lazyshrey.in/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen relative">
      <main className="relative z-10">
        <section id="about">
          <About />
        </section>
        <section id="education">
          <Education />
        </section>
        <section id="interests">
          <Interests />
        </section>
        <section id="footer">
          <Footer />
        </section>
      </main>
    </div>
  );
}
