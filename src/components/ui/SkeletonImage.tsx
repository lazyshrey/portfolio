"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

const LOADED_IMAGE_CACHE = new Set<string>();
const PRELOADING_IMAGES = new Set<string>();

export function isImageCached(src?: string | Blob): boolean {
  return typeof src === "string" && LOADED_IMAGE_CACHE.has(src);
}

export function preloadImage(src?: string): void {
  if (typeof window === "undefined" || !src) return;
  if (LOADED_IMAGE_CACHE.has(src) || PRELOADING_IMAGES.has(src)) return;

  PRELOADING_IMAGES.add(src);
  const img = new window.Image();
  img.decoding = "async";
  img.onload = () => {
    LOADED_IMAGE_CACHE.add(src);
    PRELOADING_IMAGES.delete(src);
    if (typeof img.decode === "function") {
      img.decode().catch(() => {});
    }
  };
  img.onerror = () => {
    PRELOADING_IMAGES.delete(src);
  };
  img.src = src;
}

interface SkeletonImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
  skeletonClassName?: string;
  fallbackSrc?: string;
}

/**
 * Image wrapper that displays a smooth Linear-style skeleton shimmer until loaded,
 * skipping skeleton flash completely when the image is already cached in memory.
 */
export const SkeletonImage: React.FC<SkeletonImageProps> = ({
  src,
  alt = "",
  className,
  wrapperClassName,
  skeletonClassName,
  fallbackSrc,
  onLoad,
  onError,
  ...props
}) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [loaded, setLoaded] = useState(() => isImageCached(src));
  const imgRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    setCurrentSrc(src);
    setLoaded(isImageCached(src));
  }, [src]);

  useLayoutEffect(() => {
    if (
      typeof currentSrc === "string" &&
      (LOADED_IMAGE_CACHE.has(currentSrc) ||
        (imgRef.current?.complete && imgRef.current.naturalWidth > 0))
    ) {
      LOADED_IMAGE_CACHE.add(currentSrc);
      setLoaded(true);
    }
  }, [currentSrc]);

  return (
    <div className={cn("relative overflow-hidden", wrapperClassName)}>
      {!loaded && (
        <Skeleton
          aria-hidden="true"
          className={cn(
            "absolute inset-0 h-full w-full rounded-none border-0",
            skeletonClassName
          )}
        />
      )}
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        onLoad={(e) => {
          if (typeof currentSrc === "string") {
            LOADED_IMAGE_CACHE.add(currentSrc);
          }
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          if (fallbackSrc && currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
          } else {
            setLoaded(true);
          }
          onError?.(e);
        }}
        className={cn(
          loaded ? "opacity-100" : "opacity-0 transition-opacity duration-200 ease-out",
          className
        )}
        {...props}
      />
    </div>
  );
};
