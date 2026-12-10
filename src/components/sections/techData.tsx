import React from "react";
import {
  SiPython,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiDocker,
  SiGooglecloud,
  SiFirebase,
  SiTypescript,
  SiNextdotjs,
  SiFramer,
  SiVite,
  SiSocketdotio,
  SiTauri,
  SiElectron,
  SiExpo,
  SiCapacitor,
  SiTurborepo,
  SiFastapi,
} from "react-icons/si";

const UnslothIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M12 21c4.5 0 8-3.5 8-8 0-3-.5-4-3-6s-3.5-2-5-2-2.5 0-5 2-3 3-3 6c0 4.5 3.5 8 8 8z" />
    <path d="M7 11.5c.5-.8 1.8-1.2 2.5-.5.7.7.8 1.8.3 2.5-.5.7-1.8 1.1-2.5.3-.7-.7-.8-1.6-.3-2.3z" />
    <path d="M17 11.5c-.5-.8-1.8-1.2-2.5-.5-.7.7-.8 1.8-.3 2.5.5.7 1.8 1.1 2.5.3.7-.7.8-1.6.3-2.3z" />
    <circle cx="8.5" cy="12.5" r="1" fill="currentColor" />
    <circle cx="15.5" cy="12.5" r="1" fill="currentColor" />
    <path d="M10 16.5c1 .5 3 .5 4 0l-2-1.5-2 1.5z" />
  </svg>
);

const ZustandIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <circle cx="6.5" cy="7.5" r="2.5" />
    <circle cx="17.5" cy="7.5" r="2.5" />
    <rect x="4" y="8" width="16" height="12" rx="5" />
    <circle cx="8.5" cy="12" r="0.75" fill="currentColor" />
    <circle cx="15.5" cy="12" r="0.75" fill="currentColor" />
    <ellipse cx="12" cy="15" rx="2.5" ry="1.5" />
  </svg>
);

const GroqIcon = () => (
  <svg fill="currentColor" fillRule="evenodd" viewBox="0 0 24 24" className="w-4 h-4">
    <path d="M12.036 2c-3.853-.035-7 3-7.036 6.781-.035 3.782 3.055 6.872 6.908 6.907h2.42v-2.566h-2.292c-2.407.028-4.38-1.866-4.408-4.23-.029-2.362 1.901-4.298 4.308-4.326h.1c2.407 0 4.358 1.915 4.365 4.278v6.305c0 2.342-1.944 4.25-4.323 4.279a4.375 4.375 0 01-3.033-1.252l-1.851 1.818A7 7 0 0012.029 22h.092c3.803-.056 6.858-3.083 6.879-6.816v-6.5C18.907 4.963 15.817 2 12.036 2z" />
  </svg>
);

const UpstashIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M13.8027 0C11.193 0 8.583.9952 6.5918 2.9863c-3.9823 3.9823-3.9823 10.4396 0 14.4219 1.9911 1.9911 5.2198 1.9911 7.211 0 1.991-1.9911 1.991-5.2198 0-7.211L12 12c.9956.9956.9956 2.6098 0 3.6055-.9956.9955-2.6099.9955-3.6055 0-2.9866-2.9868-2.9866-7.8297 0-10.8164 2.9868-2.9868 7.8297-2.9868 10.8164 0l1.8028-1.8028C19.0225.9952 16.4125 0 13.8027 0zM12 12c-.9956-.9956-.9956-2.6098 0-3.6055.9956-.9955 2.6098-.9955 3.6055 0 2.9867 2.9868 2.9867 7.8297 0 10.8164-2.9867 2.9868-7.8297 2.9868-10.8164 0l-1.8028 1.8028c3.9823 3.9822 10.4396 3.9822 14.4219 0 3.9823-3.9824 3.9823-10.4396 0-14.4219-.9956-.9956-2.3006-1.4922-3.6055-1.4922-1.3048 0-2.6099.4966-3.6054 1.4922-1.9912 1.9912-1.9912 5.2198 0 7.211z" />
  </svg>
);

const OllamaIcon = () => (
  <svg fill="currentColor" fillRule="evenodd" viewBox="0 0 24 24" className="w-4 h-4">
    <path d="M7.905 1.09c.216.085.411.225.588.41.295.306.544.744.734 1.263.191.522.315 1.1.362 1.68a5.054 5.054 0 012.049-.636l.051-.004c.87-.07 1.73.087 2.48.474.101.053.2.11.297.17.05-.569.172-1.134.36-1.644.19-.52.439-.957.733-1.264a1.67 1.67 0 01.589-.41c.257-.1.53-.118.796-.042.401.114.745.368 1.016.737.248.337.434.769.561 1.287.23.934.27 2.163.115 3.645l.053.04.026.019c.757.576 1.284 1.397 1.563 2.35.435 1.487.216 3.155-.534 4.088l-.018.021.002.003c.417.762.67 1.567.724 2.4l.002.03c.064 1.065-.2 2.137-.814 3.19l-.007.01.01.024c.472 1.157.62 2.322.438 3.486l-.006.039a.651.651 0 01-.747.536.648.648 0 01-.54-.742c.167-1.033.01-2.069-.48-3.123a.643.643 0 01.04-.617l.004-.006c.604-.924.854-1.83.8-2.72-.046-.779-.325-1.544-.8-2.273a.644.644 0 01.18-.886l.009-.006c.243-.159.467-.565.58-1.12a4.229 4.229 0 00-.095-1.974c-.205-.7-.58-1.284-1.105-1.683-.595-.454-1.383-.673-2.38-.61a.653.653 0 01-.632-.371c-.314-.665-.772-1.141-1.343-1.436a3.288 3.288 0 00-1.772-.332c-1.245.099-2.343.801-2.67 1.686a.652.652 0 01-.61.425c-1.067.002-1.893.252-2.497.703-.522.39-.878.935-1.066 1.588a4.07 4.07 0 00-.068 1.886c.112.558.331 1.02.582 1.269l.008.007c.212.207.257.53.109.785-.36.622-.629 1.549-.673 2.44-.05 1.018.186 1.902.719 2.536l.016.019a.643.643 0 01.095.69c-.576 1.236-.753 2.252-.562 3.052a.652.652 0 01-1.269.298c-.243-1.018-.078-2.184.473-3.498l.014-.035-.008-.012a4.339 4.339 0 01-.598-1.309l-.005-.019a5.764 5.764 0 01-.177-1.785c.044-.91.278-1.842.622-2.59l.012-.026-.002-.002c-.293-.418-.51-.953-.63-1.545l-.005-.024a5.352 5.352 0 01.093-2.49c.262-.915.777-1.701 1.536-2.269.06-.045.123-.09.186-.132-.159-1.493-.119-2.73.112-3.67.127-.518.314-.95.562-1.287.27-.368.614-.622 1.015-.737.266-.076.54-.059.797.042z" />
  </svg>
);

export const techRow1 = [
  { name: "TypeScript", icon: <SiTypescript className="w-4 h-4" /> },
  { name: "React", icon: <SiReact className="w-4 h-4" /> },
  { name: "Next.js", icon: <SiNextdotjs className="w-4 h-4" /> },
  { name: "Tauri", icon: <SiTauri className="w-4 h-4" /> },
  { name: "Electron", icon: <SiElectron className="w-4 h-4" /> },
  { name: "Expo", icon: <SiExpo className="w-4 h-4" /> },
  { name: "Socket.io", icon: <SiSocketdotio className="w-4 h-4" /> },
  { name: "Turborepo", icon: <SiTurborepo className="w-4 h-4" /> },
  { name: "Zustand", icon: <ZustandIcon /> },
  { name: "FastAPI", icon: <SiFastapi className="w-4 h-4" /> },
  { name: "Framer", icon: <SiFramer className="w-4 h-4" /> },
  { name: "Vite", icon: <SiVite className="w-4 h-4" /> },
];

export const techRow2 = [
  { name: "Node.js", icon: <SiNodedotjs className="w-4 h-4" /> },
  { name: "Express", icon: <SiExpress className="w-4 h-4" /> },
  { name: "Python", icon: <SiPython className="w-4 h-4" /> },
  { name: "MongoDB", icon: <SiMongodb className="w-4 h-4" /> },
  { name: "Upstash", icon: <UpstashIcon /> },
  { name: "Groq AI", icon: <GroqIcon /> },
  { name: "Ollama", icon: <OllamaIcon /> },
  { name: "Unsloth", icon: <UnslothIcon /> },
  { name: "Capacitor", icon: <SiCapacitor className="w-4 h-4" /> },
  { name: "Docker", icon: <SiDocker className="w-4 h-4" /> },
  { name: "Google Cloud", icon: <SiGooglecloud className="w-4 h-4" /> },
  { name: "Firebase", icon: <SiFirebase className="w-4 h-4" /> },
];
