"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface LanguageItem {
  id: string;
  name: string;
  short: string;
  color: string;
  note: string;
  projects: string[];
  renderLogo: (size?: number) => React.ReactNode;
}

const LANGUAGES: LanguageItem[] = [
  {
    id: "typescript",
    name: "TypeScript",
    short: "TS",
    color: "#3178C6",
    note: "Type-safe full-stack apps & motion architecture",
    projects: ["InterviewX AI", "SLIET Voice"],
    renderLogo: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="6" fill="#3178C6" />
        <path
          d="M9.5 14.5H16.5V16.8H14.2V25H11.8V16.8H9.5V14.5ZM23.8 16.4C23.1 16 22.2 15.8 21.4 15.8C20.4 15.8 19.9 16.2 19.9 16.8C19.9 17.5 20.5 17.8 21.9 18.4C23.9 19.2 24.9 20.1 24.9 21.9C24.9 23.9 23.3 25.2 20.7 25.2C19.4 25.2 18.1 24.9 17.2 24.4V21.9C18.1 22.5 19.4 22.9 20.5 22.9C21.6 22.9 22.3 22.5 22.3 21.8C22.3 21.1 21.7 20.7 20.2 20.1C18.3 19.3 17.3 18.4 17.3 16.7C17.3 14.8 18.9 13.6 21.3 13.6C22.4 13.6 23.1 13.8 23.8 14.1V16.4Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: "python",
    name: "Python",
    short: "PY",
    color: "#3776AB",
    note: "YOLOv8 vision pipelines, OpenCV & Indic voice AI",
    projects: ["VisionX", "ArogyaDesk", "RajJarvis"],
    renderLogo: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M15.9 3C10.9 3 11.2 5.2 11.2 5.2V7.6H16V8.4H8.9C8.9 8.4 5.5 8 5.5 13C5.5 18 8.5 17.8 8.5 17.8H10.3V15.4C10.3 15.4 10.2 12.4 13.3 12.4H18.4C18.4 12.4 21.3 12.5 21.3 9.6V5.8C21.3 5.8 21.7 3 15.9 3ZM13.3 4.8C13.9 4.8 14.3 5.2 14.3 5.8C14.3 6.4 13.9 6.8 13.3 6.8C12.7 6.8 12.3 6.4 12.3 5.8C12.3 5.2 12.7 4.8 13.3 4.8Z"
          fill="#3776AB"
        />
        <path
          d="M16.1 29C21.1 29 20.8 26.8 20.8 26.8V24.4H16V23.6H23.1C23.1 23.6 26.5 24 26.5 19C26.5 14 23.5 14.2 23.5 14.2H21.7V16.6C21.7 16.6 21.8 19.6 18.7 19.6H13.6C13.6 19.6 10.7 19.5 10.7 22.4V26.2C10.7 26.2 10.3 29 16.1 29ZM18.7 27.2C18.1 27.2 17.7 26.8 17.7 26.2C17.7 25.6 18.1 25.2 18.7 25.2C19.3 25.2 19.7 25.6 19.7 26.2C19.7 26.8 19.3 27.2 18.7 27.2Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    id: "react",
    name: "React / Next.js",
    short: "NEXT",
    color: "#00B4D8",
    note: "Server-rendered web platforms & Framer Motion",
    projects: ["TechFest 3D", "ArogyaDesk"],
    renderLogo: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="2.6" fill="#00B4D8" />
        <ellipse cx="16" cy="16" rx="12.5" ry="4.8" stroke="#00B4D8" strokeWidth="1.6" />
        <ellipse
          cx="16"
          cy="16"
          rx="12.5"
          ry="4.8"
          transform="rotate(60 16 16)"
          stroke="#00B4D8"
          strokeWidth="1.6"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="12.5"
          ry="4.8"
          transform="rotate(120 16 16)"
          stroke="#00B4D8"
          strokeWidth="1.6"
        />
      </svg>
    ),
  },
  {
    id: "threejs",
    name: "Three.js & WebGL",
    short: "3D",
    color: "#FF5226",
    note: "Real-time 3D viewports & GSAP camera timelines",
    projects: ["TechFest 3D"],
    renderLogo: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M5 7L27 12.5L11.5 27.5L5 7Z"
          stroke="#FF5226"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M16 9.8L19.2 20L8.5 17.2L16 9.8Z"
          stroke="#FF5226"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M16 9.8L11.5 27.5" stroke="#FF5226" strokeWidth="1.2" opacity="0.6" />
      </svg>
    ),
  },
  {
    id: "flutter",
    name: "Flutter & Dart",
    short: "DART",
    color: "#54C5F8",
    note: "Cross-platform mobile UI & live Firestore sync",
    projects: ["SLIET Hostel Hub", "SyncBridge"],
    renderLogo: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M17.5 3.5L6 15L9.6 18.6L24.7 3.5H17.5Z" fill="#54C5F8" />
        <path d="M17.5 14.8L11.4 20.9L15 24.5L24.7 14.8H17.5Z" fill="#54C5F8" />
        <path d="M15 24.5L18.1 27.6H25L18.5 21.1L15 24.5Z" fill="#02569B" />
      </svg>
    ),
  },
  {
    id: "cpp",
    name: "C / C++",
    short: "C++",
    color: "#659AD2",
    note: "Microcontrollers, sensors & control engineering",
    projects: ["SLIET ICE Lab"],
    renderLogo: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 3L27.2 9.5V22.5L16 29L4.8 22.5V9.5L16 3Z" fill="#00599C" />
        <path
          d="M16 9.5C12.4 9.5 9.5 12.4 9.5 16C9.5 19.6 12.4 22.5 16 22.5C17.8 22.5 19.4 21.7 20.6 20.4L18.1 18.9C17.5 19.5 16.8 19.8 16 19.8C13.9 19.8 12.2 18.1 12.2 16C12.2 13.9 13.9 12.2 16 12.2C16.8 12.2 17.5 12.5 18.1 13.1L20.6 11.6C19.4 10.3 17.8 9.5 16 9.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M22.2 14.4H23.6V15.8H25V17.2H23.6V18.6H22.2V17.2H20.8V15.8H22.2V14.4ZM26.8 14.4H28.2V15.8H29.6V17.2H28.2V18.6H26.8V17.2H25.4V15.8H26.8V14.4Z"
          fill="#659AD2"
        />
      </svg>
    ),
  },
  {
    id: "fastapi",
    name: "FastAPI & AI",
    short: "API",
    color: "#009688",
    note: "Async inference backends & speech scoring",
    projects: ["InterviewX AI", "ArogyaDesk"],
    renderLogo: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="#009688" />
        <path
          d="M17.2 7.5L10.5 17.4H15.6L14.5 24.5L21.5 14.6H16.4L17.2 7.5Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: "docker",
    name: "Docker & Linux",
    short: "OPS",
    color: "#2496ED",
    note: "Containerized stacks, Postgres & macOS tooling",
    projects: ["InterviewX AI", "Mac Controller"],
    renderLogo: (size = 22) => (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="6" y="13" width="4" height="4" rx="0.8" fill="#2496ED" />
        <rect x="11" y="13" width="4" height="4" rx="0.8" fill="#2496ED" />
        <rect x="16" y="13" width="4" height="4" rx="0.8" fill="#2496ED" />
        <rect x="11" y="8" width="4" height="4" rx="0.8" fill="#2496ED" />
        <rect x="16" y="8" width="4" height="4" rx="0.8" fill="#2496ED" />
        <path
          d="M4 18.5H24.2C25.9 18.5 27.6 17.4 28.4 15.8C27.1 15.3 25.8 15.5 25 16.2C24.5 14.8 23.3 14.2 23.3 14.2C22.4 15.4 22.5 17 23.2 18.5H4C4.2 23.1 8 26 14 26C20.5 26 25.6 22.5 26.8 18.5"
          stroke="#2496ED"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function HeroLanguageDock({
  onSelectSkill,
}: {
  onSelectSkill?: (skillName: string) => void;
}) {
  const [selectedId, setSelectedId] = useState<string>(LANGUAGES[0].id);
  const [pulseCount, setPulseCount] = useState(0);

  const activeIndex = LANGUAGES.findIndex((l) => l.id === selectedId);
  const active = LANGUAGES[activeIndex >= 0 ? activeIndex : 0];

  const handleSelect = (id: string, name: string) => {
    setSelectedId(id);
    setPulseCount((c) => c + 1);
    onSelectSkill?.(name);
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-4 pt-2">
      {/* Centered Row of Interactive SVG Language Logos */}
      <div
        className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 border-b border-border/70 pb-1 px-2"
        role="group"
        aria-label="Select programming language or technology"
      >
        {LANGUAGES.map((lang) => {
          const isSelected = lang.id === active.id;
          return (
            <motion.button
              key={lang.id}
              type="button"
              onClick={() => handleSelect(lang.id, lang.name)}
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 420, damping: 22 }}
              aria-pressed={isSelected}
              aria-label={`Inspect ${lang.name}`}
              data-cursor={lang.short}
              className="relative min-w-[44px] min-h-[48px] px-2 pb-2.5 flex flex-col items-center justify-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
            >
              <motion.span
                animate={
                  isSelected
                    ? { scale: 1.15, opacity: 1 }
                    : { scale: 0.95, opacity: 0.55 }
                }
                transition={{ type: "spring", stiffness: 360, damping: 22 }}
                className="group-hover:opacity-100 transition-opacity"
              >
                {lang.renderLogo(22)}
              </motion.span>
              <span
                className={`text-[9px] font-mono tracking-wider transition-colors ${
                  isSelected
                    ? "text-foreground font-semibold"
                    : "text-foreground-subtle group-hover:text-foreground-muted"
                }`}
              >
                {lang.short}
              </span>

              {isSelected && (
                <motion.span
                  layoutId="hero-lang-underline"
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  style={{ backgroundColor: lang.color }}
                  className="pointer-events-none absolute bottom-0 inset-x-1 h-[2px] rounded-full"
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Centered Single-Line Animated Readout */}
      <div className="min-h-[46px] flex items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${active.id}-${pulseCount}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-xs sm:text-sm"
          >
            <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
              {active.renderLogo(15)}
              <span>{active.name}</span>
            </span>

            <span className="text-foreground-subtle" aria-hidden="true">
              ·
            </span>

            <span className="text-foreground-muted">{active.note}</span>

            <span className="hidden sm:inline text-foreground-subtle" aria-hidden="true">
              —
            </span>

            <span className="inline-flex items-center gap-2 font-mono text-[11px]">
              {active.projects.map((proj) => (
                <a
                  key={proj}
                  href="#projects"
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-0.5 text-accent hover:underline underline-offset-4"
                >
                  <span>{proj}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              ))}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
