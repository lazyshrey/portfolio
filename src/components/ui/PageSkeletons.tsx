import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const NavSkeleton = () => (
  <div className="fixed top-4 left-0 right-0 z-50 px-4 pointer-events-none">
    <div className="max-w-[740px] mx-auto">
      <div className="flex items-center justify-between rounded-full border border-border/70 bg-background/70 backdrop-blur-md px-4 py-2">
        <Skeleton className="h-5 w-14 rounded-full" />
        <div className="hidden md:flex items-center gap-2">
          <Skeleton className="h-6 w-14 rounded-full" />
          <Skeleton className="h-6 w-14 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-12 rounded-full" />
        </div>
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
    </div>
  </div>
);

export const HomeSkeleton = () => (
  <div className="min-h-screen relative">
    <NavSkeleton />
    <main className="pt-32 pb-16 px-5">
      <div className="max-w-[680px] mx-auto space-y-12">
        {/* Identity */}
        <div>
          <div className="flex items-center gap-3.5 mb-10">
            <Skeleton className="h-12 w-12 rounded-full shrink-0" />
            <div className="space-y-2">
              <Skeleton className="h-6 w-36 rounded-md" />
              <Skeleton className="h-3.5 w-52 rounded-md" />
            </div>
          </div>

          <Skeleton className="h-11 w-4/5 rounded-lg mb-6" />

          <div className="space-y-2.5 mb-8">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="h-4 w-5/6" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              <Skeleton className="h-9 w-32 rounded-full" />
              <Skeleton className="h-9 w-28 rounded-full" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-9 w-9 rounded-full" />
              <Skeleton className="h-9 w-9 rounded-full" />
              <Skeleton className="h-9 w-9 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
);

export const CardsPageSkeleton = ({ wide = false }: { wide?: boolean }) => (
  <div className="min-h-screen relative">
    <NavSkeleton />
    <main className="pt-32 pb-16 px-5">
      <div className={`${wide ? "max-w-[740px]" : "max-w-[680px]"} mx-auto space-y-6`}>
        <div className="mb-10 space-y-3">
          <Skeleton className="h-11 w-44 rounded-lg" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-52 w-full rounded-2xl" />
        ))}
      </div>
    </main>
  </div>
);

export const ArticleSkeleton = () => (
  <div className="min-h-screen relative">
    <NavSkeleton />
    <main className="pt-32 pb-16 px-5">
      <div className="max-w-[680px] mx-auto space-y-6">
        <div className="flex items-center justify-between pb-5 border-b border-border">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-7 w-20 rounded-full" />
        </div>
        <Skeleton className="aspect-[2/1] w-full rounded-2xl" />
        <div className="flex gap-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="h-11 w-5/6 rounded-lg" />
        <div className="space-y-3 pt-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </div>
    </main>
  </div>
);
