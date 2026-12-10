"use client";

import React from "react";
import Navigation from "@/components/ui/Navigation";
import { Connect } from "@/components/sections/Connect";
import { Footer } from "@/components/sections/Footer";

export default function ConnectPage() {
  return (
    <div className="min-h-screen relative">
      <Navigation />

      <main className="relative z-10">
        <section id="connect">
          <Connect />
        </section>
        <section id="footer">
          <Footer />
        </section>
      </main>
    </div>
  );
}
