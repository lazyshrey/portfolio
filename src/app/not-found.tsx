"use client";

import Link from "next/link";
import Navigation from "@/components/ui/Navigation";
import { SpecularPill } from "@/components/reactbits/SpecularPill";

export default function NotFound() {
  return (
    <div className="min-h-screen relative flex flex-col">
      <Navigation />
      <main className="relative z-10 flex-1 flex items-center justify-center px-5">
        <div className="max-w-[420px] text-center">
          <p className="font-mono text-xs text-foreground-secondary mb-2">
            404
          </p>
          <h1 className="font-editorial italic text-4xl text-foreground mb-3">
            Page not found
          </h1>
          <p className="text-sm text-foreground-secondary mb-6">
            The route you requested does not exist or has moved.
          </p>
          <SpecularPill href="/" variant="solid">
            Return home
          </SpecularPill>
          <div className="mt-4">
            <Link href="/projects" className="prose-link text-xs text-foreground-secondary">
              Browse projects
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
