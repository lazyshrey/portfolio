"use client";

import React, { useState } from "react";
import Navigation from "@/components/ui/Navigation";
import { Footer } from "@/components/sections/Footer";
import { BlogPost } from "@/lib/blogs";
import { BlurText } from "@/components/reactbits/BlurText";
import { BlogCard } from "@/components/blog/BlogCard";

interface BlogIndexClientProps {
  posts: BlogPost[];
}

export default function BlogIndexClient({ posts }: BlogIndexClientProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = Array.from(new Set(posts.flatMap((post) => post.tags))).sort();
  const filteredPosts = selectedTag
    ? posts.filter((post) => post.tags.includes(selectedTag))
    : posts;

  const toggleTag = (tag: string) =>
    setSelectedTag((prev) => (prev === tag ? null : tag));

  return (
    <div className="min-h-screen relative">
      <Navigation />

      <main className="relative z-10 pt-32 pb-8 px-5">
        <div className="max-w-[740px] mx-auto">
          <div className="mb-8">
            <h1 className="font-editorial italic text-4xl sm:text-5xl tracking-tight text-foreground mb-3">
              <BlurText text="Writing" delay={0.04} />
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
