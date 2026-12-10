"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

const APP_ROUTES = [
  "/",
  "/about",
  "/experience",
  "/projects",
  "/blog",
  "/connect",
];

/**
 * Prefetches all portfolio routes in the background after initial idle.
 * In production, uses Next.js router.prefetch(); in dev mode (where router.prefetch
 * is a no-op), warms Turbopack compilation via low-priority background fetch.
 */
export const RoutePrefetcher: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const warmedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    warmedRef.current.add(pathname);
    const targets = APP_ROUTES.filter((route) => !warmedRef.current.has(route));
    if (targets.length === 0) return;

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
        }, index * 180);
        timers.push(id);
      });
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(runPrefetch, { timeout: 1000 });
      return () => {
        controller.abort();
        timers.forEach((t) => window.clearTimeout(t));
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timerId = window.setTimeout(runPrefetch, 250);
    return () => {
      controller.abort();
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(timerId);
    };
  }, [pathname, router]);

  return null;
};
