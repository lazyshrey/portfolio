"use client";

import React from "react";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Interests } from "@/components/sections/Interests";
import { Footer } from "@/components/sections/Footer";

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
