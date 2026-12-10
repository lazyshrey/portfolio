"use client";

import React from "react";
import Navigation from "@/components/ui/Navigation";
import { Hero } from "@/components/sections/Hero";

export default function Page() {
  return (
    <div className="min-h-screen relative flex flex-col">
      <Navigation />

      <main className="relative z-10 flex-1 flex flex-col justify-center">
        <section id="hero">
          <Hero />
        </section>
      </main>
    </div>
  );
}
