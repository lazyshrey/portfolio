"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { preloadImage } from "@/components/ui/SkeletonImage";

export interface BlogPrefetchTarget {
  href: string;
  image?: string;
}

const APP_ROUTES = [
  "/",
  "/about",
  "/experience",
  "/projects",
  "/blog",
  "/connect",
];

/**
 * Prefetches all core routes AND every blog article route + cover image after initial idle
 * so opening any page or blog post responds immediately from Next.js cache.
 */
export const RoutePrefetcher: React.FC<{
  blogTargets?: BlogPrefetchTarget[];
}> = ({ blogTargets = [] }) => {
  const router = useRouter();
  const pathname = usePathname();
  const warmedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    warmedRef.current.add(pathname);

    const allRoutes = [
      ...APP_ROUTES,
      ...blogTargets.map((b) => b.href),
    ];
    const targets = allRoutes.filter((route) => !warmedRef.current.has(route));
    const imagesToPreload = blogTargets
      .map((b) => b.image)
      .filter((img): img is string => Boolean(img));

    if (targets.length === 0 && imagesToPreload.length === 0) return;

    const controller = new AbortController();
    const timers: number[] = [];

    const runPrefetch = () => {
      targets.forEach((route, index) => {
        const id = window.setTimeout(() => {
          warmedRef.current.add(route);
          router.prefetch(route);
          if (process.env.NODE_ENV === "development") {
            fetch(route, {
              method: "GET",
              credentials: "same-origin",
              signal: controller.signal,
            }).catch(() => {});
          }
        }, index * 55);
        timers.push(id);
      });

      imagesToPreload.forEach((src, index) => {
        const id = window.setTimeout(() => {
          preloadImage(src);
        }, targets.length * 40 + index * 45);
        timers.push(id);
      });
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(runPrefetch, { timeout: 600 });
      return () => {
        controller.abort();
        timers.forEach((t) => window.clearTimeout(t));
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timerId = window.setTimeout(runPrefetch, 150);
    return () => {
      controller.abort();
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(timerId);
    };
  }, [pathname, router, blogTargets]);

  return null;
};
