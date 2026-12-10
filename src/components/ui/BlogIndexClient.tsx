"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Footer } from "@/components/sections/Footer";
import { BlogPost } from "@/lib/blogs";
import { BlurText } from "@/components/reactbits/BlurText";
import { BlogCard } from "@/components/blog/BlogCard";
import { preloadImage } from "@/components/ui/SkeletonImage";
import {
  getSavedBlogScrollState,
  updateBlogScrollPosition,
} from "@/lib/blogScrollState";

interface BlogIndexClientProps {
  posts: BlogPost[];
}

export default function BlogIndexClient({ posts }: BlogIndexClientProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const selectedTagRef = useRef<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    selectedTagRef.current = selectedTag;
    updateBlogScrollPosition(window.scrollY, selectedTag);
  }, [selectedTag]);

  // Restore saved tag filter + scroll offset when returning from an article or via browser Back
  useLayoutEffect(() => {
    const saved = getSavedBlogScrollState();
    if (!saved?.shouldRestore) return;

    if (saved.selectedTag) {
      setSelectedTag(saved.selectedTag);
    }

    const applyScroll = () => {
      window.scrollTo(0, saved.scrollY);
      const lenis = (
        window as unknown as {
          lenisInstance?: {
            scrollTo: (
              target: number,
              opts?: { immediate?: boolean; force?: boolean }
            ) => void;
            resize: () => void;
          } | null;
        }
      ).lenisInstance;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(saved.scrollY, { immediate: true, force: true });
      }
    };

    applyScroll();
    const rafId = requestAnimationFrame(applyScroll);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Track scroll position passively so browser Back/Forward restores the exact scroll depth
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        updateBlogScrollPosition(window.scrollY, selectedTagRef.current);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Immediately preload all blog routes and cover images concurrently on mount
  useEffect(() => {
    const controller = new AbortController();
    posts.forEach((post) => {
      const href = `/blog/${post.slug}`;
      router.prefetch(href);
      if (post.image) preloadImage(post.image);
      if (process.env.NODE_ENV === "development") {
        fetch(href, {
          method: "GET",
          credentials: "same-origin",
          signal: controller.signal,
        }).catch(() => {});
      }
    });
    return () => controller.abort();
  }, [posts, router]);

  const allTags = Array.from(new Set(posts.flatMap((post) => post.tags))).sort();
  const filteredPosts = selectedTag
    ? posts.filter((post) => post.tags.includes(selectedTag))
    : posts;

  const toggleTag = (tag: string) =>
    setSelectedTag((prev) => (prev === tag ? null : tag));

  return (
    <div className="min-h-screen relative">
      <main className="relative z-10 pt-32 pb-8 px-5">
        <div className="max-w-[740px] mx-auto">
          <div className="mb-8">
            <h1 className="font-editorial italic text-4xl sm:text-5xl tracking-tight text-foreground mb-3">
              <BlurText text="Writing" delay={0.02} />
            </h1>
            <p className="text-[15.5px] leading-[1.7] text-foreground-secondary max-w-[58ch]">
              Technical write-ups, systems architecture notes, and experiments in
              applied AI and Linux tooling.
            </p>
          </div>

          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 items-center pb-8 mb-6 border-b border-border">
              <button
                type="button"
                onClick={() => setSelectedTag(null)}
                className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                  selectedTag === null
                    ? "bg-foreground text-background border-foreground"
                    : "bg-background/70 text-foreground-secondary border-border hover:text-foreground"
                }`}
              >
                All
              </button>
              {allTags.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                    selectedTag === tag
                      ? "bg-foreground text-background border-foreground"
                      : "bg-background/70 text-foreground-secondary border-border hover:text-foreground"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}

          {filteredPosts.length > 0 ? (
            <div className="space-y-4">
              {filteredPosts.map((post) => (
                <BlogCard
                  key={post.slug}
                  post={post}
                  selectedTag={selectedTag}
                  onSelectTag={toggleTag}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border p-12 text-center">
              <p className="text-base font-medium text-foreground mb-1">
                No articles match this filter
              </p>
              <p className="text-sm text-foreground-secondary mb-5">
                Clear the selected tag to see every post.
              </p>
              <button
                type="button"
                onClick={() => setSelectedTag(null)}
                className="rounded-full bg-foreground text-background px-4 py-1.5 text-xs font-medium hover:opacity-90 transition-opacity"
              >
                Show all posts
              </button>
            </div>
          )}
        </div>

        <Footer />
      </main>
    </div>
  );
}
