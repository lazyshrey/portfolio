import React from "react";
import { cn } from "@/lib/utils";

/**
 * Linear-style hardware-accelerated shimmer skeleton.
 */
function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "skeleton-shimmer relative overflow-hidden rounded-lg bg-surface/90 border border-border/40",
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };
