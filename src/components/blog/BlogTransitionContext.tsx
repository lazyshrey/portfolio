"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { hasPendingBlogRestore } from "@/lib/blogScrollState";

interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

type TargetRole = "card" | "hero";

interface ActiveTransition {
  slug: string;
  src: string;
  alt: string;
  fromRect: RectBox;
  toRect: RectBox | null;
  targetPath: string;
  expectedRole: TargetRole;
}

interface StartTransitionParams {
  slug: string;
  src: string;
  alt: string;
  element: HTMLElement | null;
  href: string;
  expectedRole: TargetRole;
}

interface BlogTransitionContextValue {
  activeSlug: string | null;
  startTransition: (params: StartTransitionParams) => void;
  registerTarget: (
    slug: string,
    role: TargetRole,
    element: HTMLElement | null
  ) => void;
}

const BlogTransitionContext = createContext<BlogTransitionContextValue | null>(
  null
);

export const BlogTransitionProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [transition, setTransition] = useState<ActiveTransition | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const transitionRef = useRef<ActiveTransition | null>(null);

  const clearTransition = useCallback(() => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    transitionRef.current = null;
    setTransition(null);
  }, []);

  const startTransition = useCallback(
    ({ slug, src, alt, element, href, expectedRole }: StartTransitionParams) => {
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!element || !src || prefersReducedMotion) {
        router.push(href, {
          scroll: !(href === "/blog" && hasPendingBlogRestore()),
        });
        return;
      }

      const rect = element.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        router.push(href, {
          scroll: !(href === "/blog" && hasPendingBlogRestore()),
        });
        return;
      }

      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);

      const next: ActiveTransition = {
        slug,
        src,
        alt,
        fromRect: {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        },
        toRect: null,
        targetPath: href,
        expectedRole,
      };

      transitionRef.current = next;
      setTransition(next);

      timeoutRef.current = window.setTimeout(() => {
        clearTransition();
      }, 2500);

      router.push(href, {
        scroll: !(href === "/blog" && hasPendingBlogRestore()),
      });
    },
    [router, clearTransition]
  );

  const registerTarget = useCallback(
    (slug: string, role: TargetRole, element: HTMLElement | null) => {
      const current = transitionRef.current;
      if (
        !current ||
        current.slug !== slug ||
        current.expectedRole !== role ||
        !element
      ) {
        return;
      }

      requestAnimationFrame(() => {
        const latest = transitionRef.current;
        if (!latest || latest.slug !== slug || latest.expectedRole !== role) {
          return;
        }
        const rect = element.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) {
          clearTransition();
          return;
        }
        const updated: ActiveTransition = {
          ...latest,
          toRect: {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
          },
        };
        transitionRef.current = updated;
        setTransition(updated);
      });
    },
    [clearTransition]
  );

  useEffect(() => {
    if (
      transitionRef.current &&
      pathname !== transitionRef.current.targetPath &&
      pathname !== "/blog" &&
      !pathname.startsWith("/blog/")
    ) {
      clearTransition();
    }
  }, [pathname, clearTransition]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const contextValue = useMemo(
    () => ({
      activeSlug: transition?.slug ?? null,
      startTransition,
      registerTarget,
    }),
    [transition?.slug, startTransition, registerTarget]
  );

  const renderOverlay = () => {
    if (!transition) return null;

    const { slug, fromRect, toRect, src, alt } = transition;
    const targetBox = toRect ?? fromRect;
    const scaleX = fromRect.width / targetBox.width;
    const scaleY = fromRect.height / targetBox.height;

    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[70] pointer-events-none"
      >
        {/* Pure GPU transform-only FLIP animation (zero box-shadow or border-radius repaints) */}
        <motion.div
          key={`blog-morph-${slug}`}
          initial={{
            x: fromRect.left,
            y: fromRect.top,
            scaleX,
            scaleY,
          }}
          animate={
            toRect
              ? {
                  x: targetBox.left,
                  y: targetBox.top,
                  scaleX: 1,
                  scaleY: 1,
                }
              : {
                  x: fromRect.left,
                  y: fromRect.top - 4,
                  scaleX: scaleX * 1.025,
                  scaleY: scaleY * 1.025,
                }
          }
          transition={
            toRect
              ? {
                  duration: 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }
              : {
                  duration: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
          onAnimationComplete={() => {
            if (toRect) clearTransition();
          }}
          style={{
            width: targetBox.width,
            height: targetBox.height,
            transformOrigin: "top left",
            willChange: "transform",
            backfaceVisibility: "hidden",
          }}
          className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xl"
        >
          <img
            src={src}
            alt={alt}
            decoding="sync"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
    );
  };

  return (
    <BlogTransitionContext.Provider value={contextValue}>
      {children}
      {renderOverlay()}
    </BlogTransitionContext.Provider>
  );
};

export function useBlogTransition() {
  return useContext(BlogTransitionContext);
}
