import type { Metadata } from "next";
import "@fontsource/open-runde/400.css";
import "@fontsource/open-runde/500.css";
import "@fontsource/open-runde/600.css";
import "@fontsource/open-runde/700.css";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { Providers } from "./providers";
import { getBlogPosts } from "@/lib/blogs-server";

export const metadata: Metadata = {
  title: "Shrey Jaiswal | Software Developer & AI Systems Engineer",
  description:
    "Software Developer and AI Systems Engineer with 3+ years experience. Specializing in cross-platform systems (Tauri, Electron, Expo, Capacitor, MERN), local LLMs (Unsloth, Ollama), and Linux DevOps.",
  keywords: [
    "Software Developer",
    "Tauri",
    "Electron",
    "Expo",
    "Capacitor",
    "MERN Stack",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Unsloth",
    "Ollama",
    "NodeLink",
    "Groq AI",
    "LLaMA",
    "Python",
    "FastAPI",
    "Linux DevOps",
    "Home Lab",
  ],
  authors: [{ name: "Shrey Jaiswal" }],
  alternates: {
    canonical: "https://lazyshrey.in",
  },
  openGraph: {
    type: "website",
    url: "https://lazyshrey.in/",
    title: "Shrey Jaiswal - Software Developer & AI Systems Engineer",
    description:
      "Specializing in cross-platform desktop, mobile, and web applications using Tauri, Electron, Expo, and the MERN stack, combined with local LLM orchestration (Unsloth, Ollama) and Linux DevOps.",
    images: [
      {
        url: "https://raw.githubusercontent.com/lazyshrey/react-portfolio/refs/heads/main/public/mainpage.png",
        width: 1200,
        height: 630,
        alt: "Shrey Jaiswal Portfolio Main Page",
      },
    ],
    siteName: "Shrey Jaiswal Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shrey Jaiswal - Software Developer & AI Systems Engineer",
    description:
      "Specializing in cross-platform desktop, mobile, and web applications, local LLMs, and Linux DevOps.",
    images: [
      "https://raw.githubusercontent.com/lazyshrey/react-portfolio/refs/heads/main/public/mainpage.png",
    ],
  },
  icons: {
    icon: "/icon-duck.png",
    shortcut: "/icon-duck.png",
    apple: "/icon-duck.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const blogTargets = getBlogPosts().map((post) => ({
    href: `/blog/${post.slug}`,
    image: post.image || undefined,
  }));

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="lenis lenis-smooth"
    >
      <head>
        <meta name="theme-color" content="#ffffff" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Shrey Jaiswal",
              url: "https://lazyshrey.in",
              jobTitle: "Software Developer & AI Systems Engineer",
              description:
                "Software Developer specializing in cross-platform systems (Tauri, Electron, Expo, Capacitor), local LLM orchestration (Unsloth, Ollama), and custom audio servers (NodeLink).",
              image:
                "https://raw.githubusercontent.com/lazyshrey/react-portfolio/refs/heads/main/public/mainpage.png",
              sameAs: [
                "https://github.com/lazyshrey",
                "https://linkedin.com/in/shrey-jaiswal",
                "https://x.com/lazy_shrey",
                "https://melofy.lazyshrey.in",
                "https://chroma.lazyshrey.in",
              ],
              skills: [
                "Software Development",
                "Cross-Platform Desktop Apps (Tauri, Electron)",
                "Mobile App Engineering (Expo, Capacitor)",
                "MERN Stack (Next.js, Node.js, Express, MongoDB)",
                "AI Orchestration (Ollama, LLaMA, Groq API)",
                "LLM Fine-Tuning (Unsloth)",
                "DevOps & SysAdmin (Linux, Home Lab)",
              ],
            }),
          }}
        />
      </head>
      <body>
        <Providers blogTargets={blogTargets}>{children}</Providers>
      </body>
    </html>
  );
}
