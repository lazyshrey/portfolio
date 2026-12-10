"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlogPost } from "@/lib/blogs";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { SkeletonImage } from "@/components/ui/SkeletonImage";

interface BlogCardProps {
  post: BlogPost;
  selectedTag: string | null;
  onSelectTag: (tag: string) => void;
}

export const BlogCard: React.FC<BlogCardProps> = ({
  post,
  onSelectTag,
}) => (
  <SpotlightCard className="group rounded-2xl border border-border p-5 sm:p-6 transition-colors duration-200 hover:border-foreground/30">
    <div className="relative z-10">
      {post.image && (
        <Link
          href={`/blog/${post.slug}`}
          className="block mb-5 rounded-xl border border-border overflow-hidden bg-surface"
        >
          <SkeletonImage
            src={post.image}
            alt={post.title}
            wrapperClassName="relative aspect-[2/1] w-full"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            loading="lazy"
          />
        </Link>
      )}

      <div className="flex items-center justify-between gap-4 text-xs text-foreground-secondary font-mono mb-2">
        <span>{post.publishedAt}</span>
        <span>{post.readingTime}</span>
      </div>

      <Link
        href={`/blog/${post.slug}`}
        className="group/title inline-flex items-baseline gap-2 mb-2"
      >
        <h2 className="font-editorial italic text-2xl sm:text-[26px] text-foreground leading-snug group-hover/title:underline underline-offset-4 decoration-1">
          {post.title}
        </h2>
        <ArrowUpRight className="h-4 w-4 text-foreground-secondary opacity-0 group-hover/title:opacity-100 transition-opacity shrink-0" />
      </Link>

      <p className="text-[14.5px] leading-[1.65] text-foreground-secondary mb-4">
        {post.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {post.tags.map((tag) => (
          <button
            type="button"
            key={tag}
            onClick={() => onSelectTag(tag)}
            className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-foreground-secondary hover:text-foreground hover:border-foreground/40 transition-colors"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  </SpotlightCard>
);
