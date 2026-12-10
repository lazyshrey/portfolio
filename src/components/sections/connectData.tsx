import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { SiDiscord, SiBuymeacoffee, SiX } from "react-icons/si";

export interface ConnectPlatform {
  name: string;
  handle: string;
  href: string;
  icon: React.ReactNode;
  description: string;
}

export const platforms: ConnectPlatform[] = [
  {
    name: "GitHub",
    handle: "@lazyshrey",
    href: "https://github.com/lazyshrey",
    icon: <Github className="h-4 w-4" />,
    description: "Open-source repositories, system code, and LLM experiments.",
  },
  {
    name: "LinkedIn",
    handle: "/in/lazyshrey",
    href: "https://linkedin.com/in/lazyshrey",
    icon: <Linkedin className="h-4 w-4" />,
    description: "Professional timeline, collaborations, and engineering roles.",
  },
  {
    name: "X",
    handle: "@lazy_shrey",
    href: "https://x.com/lazy_shrey",
    icon: <SiX className="h-4 w-4" />,
    description: "Notes on local models, server builds, and shipping software.",
  },
  {
    name: "Discord",
    handle: "Lazy Devs",
    href: "https://discord.gg/cNBReEyvK",
    icon: <SiDiscord className="h-4 w-4" />,
    description: "Chill developer community for builders and designers.",
  },
  {
    name: "Email",
    handle: "5aprilshrey@gmail.com",
    href: "mailto:5aprilshrey@gmail.com",
    icon: <Mail className="h-4 w-4" />,
    description: "Direct inbox for freelance work, consulting, or questions.",
  },
  {
    name: "Buy Me A Coffee",
    handle: "shrey",
    href: "https://payments.cashfree.com/forms/shrey",
    icon: <SiBuymeacoffee className="h-4 w-4" />,
    description: "Support my open-source projects and specialty coffee habit.",
  },
];
