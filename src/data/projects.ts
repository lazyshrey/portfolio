export interface Project {
  title: string;
  description: string;
  features: string[];
  tech: string[];
  github?: string;
  demo?: string;
  logo: string;
  stats?: string;
}

export const projects: Project[] = [
  {
    title: "Melofy",
    description:
      "A zero-latency, high-performance music streaming platform and Spotify competitor. Engineered as a Turborepo-managed monorepo with custom NodeLink audio servers for lossless streaming, combined with a Next.js interface and Socket.IO social listening.",
    features: [
      "Lossless, zero-latency audio streaming via custom NodeLink integration",
      "Turborepo monorepo partitioning (apps/web & apps/api) for fast builds",
      "Real-time 'Listen Along' social audio sync using Socket.IO sessions",
      "Zustand global client state combined with Firebase Auth & Discord integrations",
    ],
    tech: ["Next.js", "NodeLink", "Socket.io", "Express", "Turborepo", "Firebase"],
    github: "https://github.com/lazyshrey/melofy",
    demo: "https://melofy.lazyshrey.in",
    logo: "/logos/melofy.png",
    stats: "NodeLink Powered",
  },
  {
    title: "Honey AI",
    description:
      "An intelligent Hinglish AI companion powered by Groq's LLaMA 3.3. Implements conversational processing, real-time message broadcasting via Socket.IO, Google OAuth 2.0 security, and an AI image generation playground.",
    features: [
      "Vernacular Hinglish NLP Engine conversing fluently in hybrid Hindi/English",
      "AI Image Generation interfacing with diffusion models for instant assets",
      "Real-time chat syncing and instant fallback messages using custom sockets",
      "Secure state persistence with Firebase Firestore and Express sessions",
    ],
    tech: ["LLaMA 3.3", "Groq AI", "Socket.io", "Google OAuth", "Firebase", "Express"],
    github: "https://github.com/lazyshrey/aichatbot",
    demo: "https://honey.lazyshrey.in",
    logo: "/logos/honey.png",
    stats: "Groq Speed",
  },
  {
    title: "Meowuwu",
    description:
      "A custom 'link-in-bio' SaaS and Linktree alternative for creators. Features modular animated link widgets, full user configuration saving, and a real-time dashboard for link tracking and traffic analytics.",
    features: [
      "Interactive profile customizer with animated themes & custom assets",
      "Real-time hit/click analytics and dynamic referral tracking",
      "High-performance MongoDB indexing for fast profile route rendering",
      "Mobile-optimized architecture with Framer Motion micro-animations",
    ],
    tech: ["Next.js", "TypeScript", "MongoDB", "Framer Motion", "Tailwind CSS"],
    github: "https://github.com/lazyshrey/meowuwu",
    demo: "https://meowuwu.in",
    logo: "/logos/meowuwu.png",
    stats: "Aesthetic Link",
  },
  {
    title: "Chroma AI",
    description:
      "A React Native and Expo AI-powered wallpaper generation client. Features custom style art presets, direct gallery downloads, local favorite collections, and instant high-fidelity image output powered by Pollinations AI and Groq LLMs.",
    features: [
      "AI-Driven Generation producing 4K wallpapers via Pollinations AI & Groq",
      "Curated art presets (Anime, Cinematic, Cyberpunk, 3D Render)",
      "High-performance caching and direct-to-device native image downloads",
      "Offline favorites storage built with React Native & Expo",
    ],
    tech: ["React Native", "TypeScript", "Expo", "Pollinations AI", "Groq AI"],
    github: "https://github.com/lazyshrey/chroma-ai-wallpaper-gen",
    demo: "https://chroma.lazyshrey.in",
    logo: "/logos/chroma.png",
    stats: "Expo Powered",
  },
];
