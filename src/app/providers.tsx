"use client";

import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { FluidRippleCanvas } from "@/components/reactbits/FluidRippleCanvas";
import { LiquidGlassProvider } from "@/components/reactbits/LiquidGlassContext";

export function Providers({ children }: { children: React.ReactNode }) {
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
        <TooltipProvider>
          <LiquidGlassProvider>
            <FluidRippleCanvas />
            <SmoothScroll>
              <Toaster />
              <Sonner />
              {children}
            </SmoothScroll>
          </LiquidGlassProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
