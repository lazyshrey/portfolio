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
    title: "MeshPilot",
    description:
      "My flagship masterpiece—engineered over 6 months from the ground up into a commercial product with real paying users. MeshPilot (powered by MeshConsole & MeshUtility) orchestrates a live mesh of AI coding agents like Claude Code, Codex, and Gemini CLI over a single project with persistent local terminals, a Studio canvas, Mesh HQ's live 3D office, Device Studio, shared memory, and a task board while keeping code strictly on your machine.",
    features: [
      "Flagship product built across 6 months of deep systems iteration to reach active paying users",
      "Orchestrates 30+ AI coding agents side-by-side over persistent local terminals and a durable project bus",
      "The Studio infinite workspace linking terminals, editors, git, browser, shared memory, and a task board",
      "Includes Mesh HQ live 3D office, Device Studio for mobile apps, and local-first MCP workflows",
    ],
    tech: ["Next.js", "TypeScript", "MCP", "Multi-Agent", "3D Office", "Clerk"],
    demo: "https://meshpilot.in",
    logo: "/logos/meshpilot.png",
    stats: "Flagship · 6 Months · Paying Users",
  },
  {
    title: "Melofy",
    description:
      "Not just another frontend music wrapper—Melofy is an end-to-end streaming infrastructure engineered to intercept, extract, and relay raw audio streams directly from YouTube's media CDN without video overhead or datacenter bans. Powered by custom self-hosted NodeLink v3 servers on residential infrastructure, Redis rate-limit caching, Next.js, and Socket.IO.",
    features: [
      "Direct YouTube audio CDN extraction & relaying via custom NodeLink v3 servers—zero YouTube iframe embeds",
      "Residential home-lab routing + Redis caching to bypass datacenter IP blocks and Spotify API rate limits",
      "Turborepo monorepo spanning Next.js web, Tauri v2 desktop, and Capacitor mobile clients with synced lyrics",
      "Millisecond-accurate 'Listen Along' social rooms powered by Socket.IO RTT drift correction and Zustand",
    ],
    tech: ["Next.js", "NodeLink v3", "YouTube CDN", "Redis", "Socket.io", "Tauri v2"],
    github: "https://github.com/lazyshrey/melofy",
    demo: "https://melofy.lazyshrey.in",
    logo: "/logos/melofy.png",
    stats: "Audio CDN Engine",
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
  {
    title: "Hollow Knight Android",
    description:
      "Standalone Android APK port of Hollow Knight built by translating managed Unity C# assemblies to WebAssembly and pairing them with a custom native Android harness for zero-copy APK asset streaming, thermal GPU management, and multi-touch gameplay at a locked 60 FPS.",
    features: [
      "Zero-copy LocalAssetWebViewClient streaming .wasm and .data directly from APK assets via AssetManager.open() with zero HTTP socket lag",
      "720p resolution governor and DPR-decoupled WebGL canvas reducing GPU pixel fill-rate load by 55%+ for sustained 60 FPS",
      "Dynamic floating left-zone virtual joystick, multi-touch hold mechanics, and edge-to-edge notch cutout immersive mode",
      "Cleaned desktop Steam/DirectX bindings and mapped WASM host boundaries using REA reverse-engineering tooling",
    ],
    tech: ["Android APK", "WebAssembly", "Java", "C++", "WebGL", "REA"],
    github: "https://github.com/lazyshrey/hollow-apk",
    logo: "/logos/hollow-apk.png",
    stats: "Android APK · 60 FPS",
  },
];
