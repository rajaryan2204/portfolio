"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { renderTechLogo } from "./TechLogos";

interface LanguageItem {
  id: string;
  name: string;
  short: string;
  color: string;
  note: string;
  projects: string[];
}

const LANGUAGES: LanguageItem[] = [
  {
    id: "typescript",
    name: "TypeScript",
    short: "TS",
    color: "#3178C6",
    note: "Type-safe full-stack apps & motion architecture",
    projects: ["InterviewX AI", "SLIET Voice"],
  },
  {
    id: "python",
    name: "Python",
    short: "PY",
    color: "#3776AB",
    note: "YOLOv8 vision pipelines, OpenCV & Indic voice AI",
    projects: ["VisionX", "ArogyaDesk", "RajJarvis"],
  },
  {
    id: "react",
    name: "React / Next.js",
    short: "NEXT",
    color: "#00B4D8",
    note: "Server-rendered web platforms & Framer Motion",
    projects: ["TechFest 3D", "ArogyaDesk"],
  },
  {
    id: "threejs",
    name: "Three.js & WebGL",
    short: "3D",
    color: "#FF5226",
    note: "Real-time 3D viewports & GSAP camera timelines",
    projects: ["TechFest 3D"],
  },
  {
    id: "flutter",
    name: "Flutter & Dart",
    short: "DART",
    color: "#54C5F8",
    note: "Cross-platform mobile UI & live Firestore sync",
    projects: ["SLIET Hostel Hub", "SyncBridge"],
  },
  {
    id: "cpp",
    name: "C / C++",
    short: "C++",
    color: "#659AD2",
    note: "Microcontrollers, sensors & control engineering",
    projects: ["SLIET ICE Lab"],
  },
  {
    id: "fastapi",
    name: "FastAPI & AI",
    short: "API",
    color: "#009688",
    note: "Async inference backends & speech scoring",
    projects: ["InterviewX AI", "ArogyaDesk"],
  },
  {
    id: "docker",
    name: "Docker & Linux",
    short: "OPS",
    color: "#2496ED",
    note: "Containerized stacks, Postgres & macOS tooling",
    projects: ["InterviewX AI", "Mac Controller"],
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
                {renderTechLogo(lang.id, 22)}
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
              {renderTechLogo(active.id, 15)}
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
