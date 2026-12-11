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
  metadataBase: new URL("https://lazyshrey.in"),
  title: {
    default: "Shrey Jaiswal — Software Developer & AI Systems Engineer in Prayagraj",
    template: "%s",
  },
  description:
    "Shrey Jaiswal (lazyshrey) is a Software Developer & AI Systems Engineer based in Prayagraj, Uttar Pradesh, India. Creator of MeshPilot and Melofy, and Wikimedia open-source contributor (MediaWiki & MetaWiki via Road to Wiki), specializing in Tauri, Electron, Expo, Next.js, local LLMs, and Linux DevOps.",
  keywords: [
    "Shrey Jaiswal",
    "Shrey Jaiswal Prayagraj",
    "lazyshrey",
    "Software Developer Prayagraj",
    "Full Stack Developer Prayagraj India",
    "AI Systems Engineer India",
    "MeshPilot",
    "Melofy",
    "MediaWiki",
    "MetaWiki",
    "Road to Wiki",
    "Tauri",
    "Electron",
    "Next.js",
    "Ollama",
    "Unsloth",
    "NodeLink",
    "Linux DevOps",
  ],
  authors: [{ name: "Shrey Jaiswal", url: "https://lazyshrey.in" }],
  creator: "Shrey Jaiswal",
  alternates: {
    canonical: "https://lazyshrey.in",
  },
  openGraph: {
    type: "website",
    url: "https://lazyshrey.in/",
    title: "Shrey Jaiswal — Software Developer & AI Systems Engineer (Prayagraj, India)",
    description:
      "Software Developer & AI Systems Engineer based in Prayagraj, Uttar Pradesh, India. Creator of MeshPilot and Melofy, and MediaWiki/MetaWiki open-source contributor via the Road to Wiki program.",
    images: [
      {
        url: "/mainpage.png",
        width: 1200,
        height: 630,
        alt: "Shrey Jaiswal Portfolio — Software Developer in Prayagraj, India",
      },
    ],
    siteName: "Shrey Jaiswal | lazyshrey",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@lazy_shrey",
    title: "Shrey Jaiswal — Software Developer & AI Systems Engineer in Prayagraj",
    description:
      "Software Developer & AI Systems Engineer in Prayagraj, India. Creator of MeshPilot & Melofy, and Wikimedia MediaWiki/MetaWiki contributor.",
    images: ["/mainpage.png"],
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

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://lazyshrey.in/#person",
        name: "Shrey Jaiswal",
        alternateName: ["lazyshrey", "lazy_shrey"],
        url: "https://lazyshrey.in",
        jobTitle: "Software Developer & AI Systems Engineer",
        description:
          "Software Developer and AI Systems Engineer based in Prayagraj, Uttar Pradesh, India, Wikimedia open-source contributor (MediaWiki & MetaWiki via Road to Wiki), specializing in cross-platform systems (Tauri, Electron, Expo, Capacitor, Next.js), local LLM orchestration (Unsloth, Ollama), and custom NodeLink audio servers.",
        image: "https://lazyshrey.in/avatar-duck.jpg",
        email: "mailto:5aprilshrey@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Prayagraj",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        homeLocation: {
          "@type": "City",
          name: "Prayagraj",
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "Uttar Pradesh",
            containedInPlace: {
              "@type": "Country",
              name: "India",
            },
          },
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "United University, Prayagraj",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "Manipal University Jaipur",
          },
        ],
        memberOf: {
          "@type": "ProgramMembership",
          programName: "Road to Wiki Program",
          hostingOrganization: {
            "@type": "Organization",
            name: "Wikimedia / MediaWiki & MetaWiki Open Source",
          },
        },
        sameAs: [
          "https://github.com/lazyshrey",
          "https://linkedin.com/in/lazyshrey",
          "https://x.com/lazy_shrey",
          "https://gerrit.wikimedia.org/r/q/owner:5aprilshrey@gmail.com",
          "https://meshpilot.in",
          "https://melofy.lazyshrey.in",
          "https://chroma.lazyshrey.in",
        ],
        knowsAbout: [
          "Cross-Platform Software Engineering",
          "AI Coding Agent Orchestration",
          "Tauri",
          "Electron",
          "Next.js",
          "Local LLM Fine-Tuning (Unsloth, Ollama)",
          "Audio Streaming & NodeLink",
          "MediaWiki & MetaWiki Open Source",
          "Linux DevOps & Self-Hosting",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://lazyshrey.in/#website",
        url: "https://lazyshrey.in",
        name: "Shrey Jaiswal",
        description:
          "Official portfolio of Shrey Jaiswal (lazyshrey), Software Developer & AI Systems Engineer in Prayagraj, India.",
        publisher: {
          "@id": "https://lazyshrey.in/#person",
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="lenis lenis-smooth"
    >
      <head>
        <meta name="theme-color" content="#ffffff" />
        <meta name="geo.region" content="IN-UP" />
        <meta name="geo.placename" content="Prayagraj, Uttar Pradesh, India" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body>
        <Providers blogTargets={blogTargets}>{children}</Providers>
      </body>
    </html>
  );
}
