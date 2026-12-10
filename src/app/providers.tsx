"use client";

import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { FluidRippleCanvas } from "@/components/reactbits/FluidRippleCanvas";
import { KonamiMatrixEgg } from "@/components/reactbits/KonamiMatrixEgg";
import { RoutePrefetcher, BlogPrefetchTarget } from "@/components/ui/RoutePrefetcher";
import { BlogTransitionProvider } from "@/components/blog/BlogTransitionContext";
import { RadioProvider } from "@/components/radio/RadioContext";
import { FloatingRadioButton } from "@/components/radio/FloatingRadioButton";
import Navigation from "@/components/ui/Navigation";

export function Providers({
  children,
  blogTargets = [],
}: {
  children: React.ReactNode;
  blogTargets?: BlogPrefetchTarget[];
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: false,
          },
        },
      })
  );

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <QueryClientProvider client={queryClient}>
        <RoutePrefetcher blogTargets={blogTargets} />
        <FluidRippleCanvas />
        <KonamiMatrixEgg />
        <RadioProvider>
          <Navigation />
          <FloatingRadioButton />
          <SmoothScroll>
            <BlogTransitionProvider>
              <Sonner />
              {children}
            </BlogTransitionProvider>
          </SmoothScroll>
        </RadioProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
