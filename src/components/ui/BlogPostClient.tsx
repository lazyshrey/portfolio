"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Calendar, Clock, Share2, ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Footer } from "@/components/sections/Footer";
import { SkeletonImage, preloadImage } from "@/components/ui/SkeletonImage";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";
import { useBlogTransition } from "@/components/blog/BlogTransitionContext";
import { BlogPost } from "@/lib/blogs";

interface BlogPostClientProps {
  post: BlogPost;
  allPosts: BlogPost[];
}

export default function BlogPostClient({ post, allPosts }: BlogPostClientProps) {
  const heroCoverRef = useRef<HTMLDivElement>(null);
  const transitionCtx = useBlogTransition();
  const router = useRouter();
  const isTransitioning = transitionCtx?.activeSlug === post.slug;

  useEffect(() => {
    router.prefetch("/blog");
    allPosts.forEach((p) => {
      if (p.slug !== post.slug) {
        router.prefetch(`/blog/${p.slug}`);
        if (p.image) preloadImage(p.image);
      }
    });
  }, [allPosts, post.slug, router]);

  useEffect(() => {
    if (heroCoverRef.current && transitionCtx) {
      transitionCtx.registerTarget(post.slug, "hero", heroCoverRef.current);
    }
  }, [post.slug, transitionCtx]);

  const handleBackToWriting = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      !post.image ||
      !transitionCtx
    ) {
      return;
    }
    e.preventDefault();
    transitionCtx.startTransition({
      slug: post.slug,
      src: post.image,
      alt: post.title,
      element: heroCoverRef.current,
      href: "/blog",
      expectedRole: "card",
    });
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Article link copied to clipboard.");
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  const currentIndex = allPosts.findIndex((p) => p.slug === post.slug);
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const prevPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  return (
    <div className="min-h-screen relative">
      <main className="relative z-10 pt-32 pb-8 px-5">
        <div className="max-w-[680px] mx-auto">
          <div className="flex items-center justify-between pb-5 mb-8 border-b border-border">
            <Link
              href="/blog"
              prefetch={true}
              scroll={false}
              onClick={handleBackToWriting}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground-secondary hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to writing
            </Link>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-foreground-secondary hover:text-foreground hover:border-foreground/40 transition-colors"
            >
              <Share2 className="h-3 w-3" />
              Share
            </button>
          </div>

          {post.image && (
            <div
              ref={heroCoverRef}
              className={`relative aspect-[2/1] w-full mb-7 rounded-2xl border border-border overflow-hidden bg-surface ${
                isTransitioning ? "opacity-0" : "opacity-100"
              }`}
            >
              <SkeletonImage
                src={post.image}
                alt={post.title}
                wrapperClassName="relative aspect-[2/1] w-full"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.24, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-foreground-secondary mb-3">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readingTime}
              </span>
            </div>

            <h1 className="font-editorial italic text-4xl sm:text-5xl tracking-tight text-foreground leading-[1.08] mb-5">
              {post.title}
            </h1>

            <div className="flex flex-wrap gap-1.5 pb-7 mb-7 border-b border-border">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-foreground-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>

            <article className="max-w-none">
              <MarkdownRenderer content={post.content} />
            </article>
          </motion.div>

          {(nextPost || prevPost) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-14 pt-8 border-t border-border">
              {prevPost ? (
                <Link
                  href={`/blog/${prevPost.slug}`}
                  prefetch={true}
                  className="group rounded-xl border border-border p-4 hover:border-foreground/40 transition-colors text-left"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-foreground-secondary mb-1">
                    <ArrowLeft className="h-3 w-3" /> Older
                  </span>
                  <p className="font-editorial italic text-lg text-foreground line-clamp-2 group-hover:underline underline-offset-4 decoration-1">
                    {prevPost.title}
                  </p>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextPost ? (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  prefetch={true}
                  className="group rounded-xl border border-border p-4 hover:border-foreground/40 transition-colors text-right"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-foreground-secondary mb-1 justify-end ml-auto">
                    Newer <ArrowRight className="h-3 w-3" />
                  </span>
                  <p className="font-editorial italic text-lg text-foreground line-clamp-2 group-hover:underline underline-offset-4 decoration-1">
                    {nextPost.title}
                  </p>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}
            </div>
          )}
        </div>

        <Footer />
      </main>
    </div>
  );
}
