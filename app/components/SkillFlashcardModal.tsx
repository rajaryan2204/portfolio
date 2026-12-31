"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCw, Terminal } from "lucide-react";
import DialogModal from "./DialogModal";
import { renderTechLogo } from "./TechLogos";

export interface SkillFlashcardData {
  id: string;
  title: string;
  short: string;
  category: string;
  accent: string;
  focusLabel: string;
  runtimeLabel: string;
  summary: string;
  code: string;
  filename: string;
  projects: string[];
  highlights: string[];
}

export const SKILL_FLASHCARDS: SkillFlashcardData[] = [
  {
    id: "python",
    title: "Python",
    short: "PY",
    category: "AI · Computer Vision · Voice",
    accent: "#3776AB",
    focusLabel: "YOLOv8 & PyQt6",
    runtimeLabel: "<30ms Inference",
    summary:
      "My primary language for real-time computer vision pipelines with YOLOv8 & OpenCV, desktop automation apps in PyQt6, FastAPI model servers, and Indic speech AI assistants.",
    filename: "visionx_detect.py",
    code: `from ultralytics import YOLO\nmodel = YOLO("yolov8n.pt")\nhits = model.track(frame, conf=0.6)`,
    projects: ["VisionX", "ArogyaDesk", "RajJarvis"],
    highlights: ["Real-time YOLOv8 + OpenCV", "PyQt6 Desktop GUIs", "FastAPI Async Endpoints"],
  },
  {
    id: "typescript",
    title: "TypeScript",
    short: "TS",
    category: "Full-Stack · Type Systems",
    accent: "#3178C6",
    focusLabel: "Next.js & Prisma",
    runtimeLabel: "Strict End-to-End",
    summary:
      "Powers end-to-end strict type safety across Next.js App Router APIs, Prisma database models, WebGL state refs, and responsive interactive interfaces.",
    filename: "triage_bundle.ts",
    code: `export type TriageBundle = {\n  patientId: string;\n  fhirVersion: "R4";\n};`,
    projects: ["InterviewX AI", "SLIET Voice", "TechFest 3D"],
    highlights: ["Strict App Router APIs", "Prisma + PostgreSQL Types", "Three.js Ref Choreography"],
  },
  {
    id: "javascript",
    title: "JavaScript",
    short: "JS",
    category: "Web Runtime · DOM Motion",
    accent: "#EAB308",
    focusLabel: "GSAP & Canvas",
    runtimeLabel: "60 FPS Loops",
    summary:
      "Used for high-frequency browser animations, GSAP scroll timelines, custom WebGL loops, and zero-lag pointer micro-interactions.",
    filename: "loop.js",
    code: `requestAnimationFrame(() => {\n  renderer.render(scene, camera);\n});`,
    projects: ["TechFest 3D", "SLIET Voice"],
    highlights: ["60fps Animation Loops", "DOM & Pointer Physics", "Async Fetch Pipelines"],
  },
  {
    id: "react-nextjs",
    title: "Next.js & React",
    short: "NEXT",
    category: "Web Platforms · App Router",
    accent: "#00B4D8",
    focusLabel: "SSR & Motion",
    runtimeLabel: "Edge Ready",
    summary:
      "Core web stack for shipping production portals pairing server-rendered App Router pages, Edge OG generation, Framer Motion springs, and accessible dialogs.",
    filename: "stage.tsx",
    code: `<TiltCard cursorLabel="OPEN">\n  <SceneViewport />\n</TiltCard>`,
    projects: ["ArogyaDesk", "InterviewX AI", "TechFest 3D"],
    highlights: ["App Router & Edge OG", "Framer Motion Springs", "Accessible Native Dialogs"],
  },
  {
    id: "threejs",
    title: "Three.js & WebGL",
    short: "3D",
    category: "3D Scenes · Shaders · GLB",
    accent: "#FF5226",
    focusLabel: "Blender -> GLB",
    runtimeLabel: "60 FPS WebGL",
    summary:
      "Crafts interactive 3D worlds combining custom Blender Python-modeled `.glb` scenes, RoomEnvironment softbox lighting, GSAP scroll cameras, and dynamic CanvasTextures.",
    filename: "studio_3d.ts",
    code: `loader.load("/models/raj-studio.glb", (gltf) => {\n  scene.add(gltf.scene);\n});`,
    projects: ["TechFest 3D", "Portfolio 3D Studio"],
    highlights: ["Blender 5.3 -> GLB Pipeline", "ACESFilmic + Soft Shadows", "Dynamic CanvasTextures"],
  },
  {
    id: "flutter-dart",
    title: "Flutter & Dart",
    short: "DART",
    category: "Cross-Platform Mobile",
    accent: "#54C5F8",
    focusLabel: "Material 3 · FCM",
    runtimeLabel: "Android & iOS",
    summary:
      "Builds production mobile apps for campus ecosystems and real-time Android + macOS bridges with Firestore snapshot streams and push alerts.",
    filename: "hostel_stream.dart",
    code: `StreamBuilder<QuerySnapshot>(\n  stream: hostelFeed.snapshots(),\n  builder: (ctx, snap) => FeedView(snap),\n)`,
    projects: ["SLIET Hostel Hub", "SyncBridge"],
    highlights: ["Riverpod + Firestore Streams", "FCM Push Notifications", "Android ↔ macOS Clipboard Sync"],
  },
  {
    id: "cpp",
    title: "C / C++",
    short: "C++",
    category: "Embedded · Control Systems",
    accent: "#659AD2",
    focusLabel: "AVR & Control",
    runtimeLabel: "Real-Time Loops",
    summary:
      "Bridges software and hardware engineering at SLIET — microcontroller firmware on Arduino/AVR, sensor interfacing, and PID control fundamentals.",
    filename: "control_loop.cpp",
    code: `while (sensor.available()) {\n  pid.compute(sensor.read());\n}`,
    projects: ["Instrumentation & AVR Labs"],
    highlights: ["Arduino / AVR Interfacing", "PID Control Loops", "Signal Conditioning Basics"],
  },
  {
    id: "fastapi",
    title: "FastAPI & AI",
    short: "API",
    category: "Async Backends · ML Serving",
    accent: "#009688",
    focusLabel: "Speech & Triage",
    runtimeLabel: "Async Python",
    summary:
      "Powers low-latency REST endpoints for AI interview speech scoring, AYUSH + modern clinical triage logic, and ABDM FHIR R4 bundle generation.",
    filename: "evaluate.py",
    code: `@app.post("/api/evaluate")\nasync def evaluate(payload: SessionInput):\n  return score_transcript(payload)`,
    projects: ["InterviewX AI", "ArogyaDesk"],
    highlights: ["Pydantic Validation", "Speech & Vision Inference", "PostgreSQL / Neon Integration"],
  },
  {
    id: "docker",
    title: "Docker, Postgres & Tooling",
    short: "OPS",
    category: "Infra · Databases · OS Tools",
    accent: "#2496ED",
    focusLabel: "Containers & DBs",
    runtimeLabel: "Neon · Firebase",
    summary:
      "Manages containerized development environments, Neon serverless Postgres migrations, Firestore rules, Git workflows, and macOS system utilities.",
    filename: "compose.sh",
    code: `docker compose up --build -d\nnpx prisma migrate deploy`,
    projects: ["InterviewX AI", "Mac Controller", "SLIET Hostel Hub"],
    highlights: ["Neon Postgres + Prisma", "Firebase & Firestore", "macOS System Automation"],
  },
  {
    id: "swift", title: "Swift & SwiftUI", short: "SW", category: "Native macOS",
    accent: "#F26136", focusLabel: "SwiftUI · AppKit", runtimeLabel: "Apple Silicon",
    summary: "I built PixelRush with SwiftUI for settings, AppKit for window management and Combine for live setup progress.",
    filename: "Setup.swift", code: 'ProgressView("Preparing game", value: progress, total: 1)',
    projects: ["PixelRush"], highlights: ["Guided setup", "Controller settings", "Graphics presets"],
  },
  {
    id: "kotlin", title: "Kotlin", short: "KT", category: "Android",
    accent: "#9466ED", focusLabel: "Local sockets", runtimeLabel: "Android",
    summary: "I used Kotlin in SyncBridge to connect Android to macOS over local Wi-Fi and keep the clipboard in sync without a cloud server.",
    filename: "Clipboard.kt", code: 'val text = clipboard.primaryClip?.getItemAt(0)?.text',
    projects: ["SyncBridge"], highlights: ["Clipboard sync", "Local networking", "Media controls"],
  },
];

export function findFlashcardForSkill(skillLabel: string): SkillFlashcardData {
  const lower = skillLabel.toLowerCase();
  const match = SKILL_FLASHCARDS.find((card) => {
    if (/swift|appkit/.test(lower)) return card.id === "swift";
    if (lower === "kotlin") return card.id === "kotlin";
    if (/html|css/.test(lower)) return card.id === "react-nextjs";
    if (/riverpod|cloud messaging/.test(lower)) return card.id === "flutter-dart";
    if (/pytorch|speechrecognition/.test(lower) || lower.includes("python") || lower.includes("yolo") || lower.includes("pyqt") || lower.includes("opencv")) {
      return card.id === "python";
    }
    if (lower.includes("typescript")) return card.id === "typescript";
    if (lower.includes("javascript")) return card.id === "javascript";
    if (lower.includes("next") || lower.includes("react") || lower.includes("tailwind") || lower.includes("gsap")) {
      return lower.includes("three") ? card.id === "threejs" : card.id === "react-nextjs";
    }
    if (lower.includes("three") || lower.includes("3d")) return card.id === "threejs";
    if (lower.includes("flutter") || lower.includes("dart")) return card.id === "flutter-dart";
    if (lower === "c" || lower.includes("c++") || lower.includes("arduino") || lower.includes("control") || lower.includes("sensor") || lower.includes("automation")) {
      return card.id === "cpp";
    }
    if (lower.includes("fastapi") || lower.includes("rest") || lower.includes("api")) return card.id === "fastapi";
    return card.id === "docker";
  });
  return match || SKILL_FLASHCARDS[0];
}

export default function SkillFlashcardModal({
  activeCard,
  onClose,
  onSelectCard,
}: {
  activeCard: SkillFlashcardData | null;
  onClose: () => void;
  onSelectCard: (card: SkillFlashcardData) => void;
}) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setFlipped(false);
  }, [activeCard?.id]);

  const idx = activeCard
    ? SKILL_FLASHCARDS.findIndex((c) => c.id === activeCard.id)
    : 0;

  const goPrev = () => {
    const nextIdx = (idx - 1 + SKILL_FLASHCARDS.length) % SKILL_FLASHCARDS.length;
    onSelectCard(SKILL_FLASHCARDS[nextIdx]);
  };

  const goNext = () => {
    const nextIdx = (idx + 1) % SKILL_FLASHCARDS.length;
    onSelectCard(SKILL_FLASHCARDS[nextIdx]);
  };

  return (
    <DialogModal
      isOpen={Boolean(activeCard)}
      onClose={onClose}
      labelledBy="skill-flashcard-title"
      maxWidthClass="max-w-lg"
    >
      {activeCard && (
        <div className="space-y-4">
          <div className="flex items-center justify-between pr-12 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] sm:tracking-[0.2em] text-foreground-subtle whitespace-nowrap gap-2">
            <span>
              {String(idx + 1).padStart(2, "0")} / {SKILL_FLASHCARDS.length} · CARD
            </span>
            <span style={{ color: activeCard.accent }} className="font-semibold">
              {flipped ? "CODE & PROJECTS" : "ABOUT SKILL"}
            </span>
          </div>

          {/* 3D Perspective Collectible Flashcard */}
          <div className="relative [perspective:1200px]">
            <motion.div
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 250, damping: 24 }}
              style={{ transformStyle: "preserve-3d" }}
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              aria-label={`Flip ${activeCard.title} flashcard`}
              data-cursor="FLIP"
              className="relative min-h-[410px] sm:min-h-[376px] w-full cursor-pointer select-none"
            >
              {/* FRONT FACE — Prominent SVG Brand Logo + About Details */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  backgroundImage: `radial-gradient(280px circle at 50% 18%, ${activeCard.accent}24, transparent 72%)`,
                }}
                className="absolute inset-0 rounded-2xl border border-border bg-background p-5 sm:p-6 flex flex-col justify-between overflow-hidden shadow-inner"
              >
                <div className="flex flex-col items-center text-center space-y-3 pt-1">
                  {/* Prominent Brand Emblem */}
                  <motion.div
                    key={activeCard.id}
                    initial={{ scale: 0.8, rotate: -6 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    style={{
                      boxShadow: `0 12px 32px -10px ${activeCard.accent}55`,
                      borderColor: `${activeCard.accent}55`,
                    }}
                    className="w-20 h-20 rounded-3xl border bg-surface/90 flex items-center justify-center"
                  >
                    {renderTechLogo(activeCard.id, 46)}
                  </motion.div>

                  <div className="space-y-1">
                    <span
                      style={{ color: activeCard.accent }}
                      className="text-[10px] font-mono uppercase tracking-[0.22em] font-semibold block"
                    >
                      {activeCard.category}
                    </span>
                    <h1
                      id="skill-flashcard-title"
                      className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight"
                    >
                      {activeCard.title}
                    </h1>
                  </div>

                  <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed max-w-md">
                    {activeCard.summary}
                  </p>
                </div>

                {/* Spec Strip + Flip Prompt */}
                <div className="space-y-3 pt-2">
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-center font-mono text-[9.5px] sm:text-[10px]">
                    <div className="rounded-xl border border-border bg-surface/70 px-1.5 sm:px-2 py-2">
                      <span className="text-foreground-subtle block">FOCUS</span>
                      <span className="text-foreground font-semibold leading-tight block mt-0.5">
                        {activeCard.focusLabel}
                      </span>
                    </div>
                    <div className="rounded-xl border border-border bg-surface/70 px-1.5 sm:px-2 py-2">
                      <span className="text-foreground-subtle block">RUNTIME</span>
                      <span className="text-foreground font-semibold leading-tight block mt-0.5">
                        {activeCard.runtimeLabel}
                      </span>
                    </div>
                    <div className="rounded-xl border border-border bg-surface/70 px-1.5 sm:px-2 py-2">
                      <span className="text-foreground-subtle block">SHIPPED</span>
                      <span className="text-foreground font-semibold leading-tight block mt-0.5">
                        {activeCard.projects.length} Builds
                      </span>
                    </div>
                  </div>

                  <div className="pt-2.5 pb-0.5 border-t border-border/80 flex items-center justify-between text-[11px] sm:text-xs font-mono text-foreground-subtle">
                    <span>Tap card to view code &amp; builds</span>
                    <span className="inline-flex items-center gap-1.5 text-accent font-semibold">
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Flip</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* BACK FACE — Brand Mini Header + IDE Code + Projects Built */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="absolute inset-0 rounded-2xl border border-accent/50 bg-background p-5 sm:p-6 flex flex-col justify-between shadow-inner"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="inline-flex items-center gap-2 font-semibold text-foreground">
                      {renderTechLogo(activeCard.id, 18)}
                      <span>{activeCard.title}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-accent">
                      <RotateCw className="w-3 h-3" />
                      <span>Front</span>
                    </span>
                  </div>

                  {/* Mini IDE Code Block */}
                  <div className="rounded-xl border border-border bg-[#0B0D12] overflow-hidden text-left">
                    <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between text-[10px] font-mono text-white/60 bg-[#141821]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#FF5226]" />
                        <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                        <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                        <span className="ml-1 text-white/80">{activeCard.filename}</span>
                      </span>
                      <Terminal className="w-3 h-3 text-[#FF5226]" />
                    </div>
                    <pre className="p-3.5 text-[11px] sm:text-xs font-mono text-[#E5E7EB] overflow-x-auto leading-relaxed">
                      <code>{activeCard.code}</code>
                    </pre>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeCard.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[10px] font-mono px-2.5 py-1 rounded-full border border-border bg-surface text-foreground-muted"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="pt-3 border-t border-border flex flex-wrap items-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-foreground-subtle">
                    Built with {activeCard.short}:
                  </span>
                  {activeCard.projects.map((p) => (
                    <a
                      key={p}
                      href="#projects"
                      onClick={onClose}
                      className="inline-flex items-center gap-1 text-xs font-mono text-accent hover:underline underline-offset-4"
                    >
                      <span>{p}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quick Logo Switcher Strip */}
          <div className="flex items-center justify-center gap-1.5 flex-wrap pt-1">
            {SKILL_FLASHCARDS.map((card) => {
              const selected = card.id === activeCard.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onSelectCard(card)}
                  aria-label={`Switch to ${card.title}`}
                  className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                    selected
                      ? "border-accent bg-surface scale-110"
                      : "border-transparent opacity-55 hover:opacity-100 hover:border-border"
                  }`}
                >
                  {renderTechLogo(card.id, 18)}
                </button>
              );
            })}
          </div>

          {/* Flashcard Deck Navigation */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border bg-background hover:border-accent text-xs font-mono text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-white text-xs font-mono font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>{flipped ? "Show Logo Card" : "Flip Card"}</span>
            </button>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border bg-background hover:border-accent text-xs font-mono text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </DialogModal>
  );
}
