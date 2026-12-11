import React from "react";
import type { Metadata } from "next";
import { Connect } from "@/components/sections/Connect";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Connect | Shrey Jaiswal — Prayagraj, India",
  description:
    "Get in touch with Shrey Jaiswal (lazyshrey), Software Developer & AI Systems Engineer based in Prayagraj, Uttar Pradesh, India, via GitHub, LinkedIn, X, Discord, or email.",
  alternates: {
    canonical: "https://lazyshrey.in/connect",
  },
  openGraph: {
    title: "Connect with Shrey Jaiswal",
    description:
      "Contact Shrey Jaiswal (Prayagraj, India) for engineering collaborations, systems consulting, and AI tooling.",
    url: "https://lazyshrey.in/connect",
  },
};

export default function ConnectPage() {
  return (
    <div className="min-h-screen relative">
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
