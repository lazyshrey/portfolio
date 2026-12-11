import React from 'react';
import { Metadata } from 'next';
import { getBlogPosts } from '@/lib/blogs-server';
import BlogIndexClient from '@/components/ui/BlogIndexClient';

export const metadata: Metadata = {
  title: "Writing | Shrey Jaiswal — Systems, Audio & WASM",
  description:
    "Technical write-ups and systems engineering notes by Shrey Jaiswal (Prayagraj, India) on custom audio CDNs, Linux home labs, and WebAssembly porting.",
  alternates: {
    canonical: "https://lazyshrey.in/blog",
  },
  openGraph: {
    title: "Writing | Shrey Jaiswal",
    description:
      "Technical write-ups and systems notes by Shrey Jaiswal (Prayagraj, India).",
    url: "https://lazyshrey.in/blog",
  },
};

export default function BlogIndexPage() {
  const posts = getBlogPosts();
  return <BlogIndexClient posts={posts} />;
}
