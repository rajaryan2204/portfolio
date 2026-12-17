"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCw, Code2 } from "lucide-react";
import DialogModal from "./DialogModal";

export interface SkillFlashcardData {
  id: string;
  title: string;
  category: string;
  accent: string;
  summary: string;
  code: string;
  projects: string[];
  highlights: string[];
}

export const SKILL_FLASHCARDS: SkillFlashcardData[] = [
  {
    id: "python",
    title: "Python",
    category: "Core Language · AI & Vision",
    accent: "#3776AB",
    summary:
      "Primary language for YOLOv8 computer vision pipelines, OpenCV desktop eyes, FastAPI inference backends, and Indic voice AI.",
    code: `from ultralytics import YOLO\nmodel = YOLO("yolov8n.pt")\nhits = model.track(frame, conf=0.6)`,
    projects: ["VisionX", "ArogyaDesk", "RajJarvis"],
    highlights: ["Real-time YOLOv8 + OpenCV", "PyQt6 Desktop GUIs", "FastAPI Async Endpoints"],
  },
  {
    id: "typescript",
    title: "TypeScript",
    category: "Core Language · Full-Stack",
    accent: "#3178C6",
    summary:
      "End-to-end strict type safety across Next.js App Router, Prisma ORM schemas, API routes, and WebGL motion components.",
    code: `export type TriageBundle = {\n  patientId: string;\n  fhirVersion: "R4";\n};`,
    projects: ["InterviewX AI", "SLIET Voice", "TechFest 3D"],
    highlights: ["Strict App Router APIs", "Prisma + PostgreSQL Types", "Three.js Ref Choreography"],
  },
  {
    id: "javascript",
    title: "JavaScript",
    category: "Core Language · Web & DOM",
    accent: "#F7DF1E",
    summary:
      "Browser runtime performance, GSAP timelines, Canvas animations, and custom interactive tooling.",
    code: `requestAnimationFrame(() => {\n  scene.render(camera);\n});`,
    projects: ["TechFest 3D", "SLIET Voice"],
    highlights: ["60fps Animation Loops", "DOM & Pointer Physics", "Async Fetch Pipelines"],
  },
  {
    id: "react-nextjs",
    title: "Next.js & React",
    category: "Web & 3D Stack",
    accent: "#00B4D8",
    summary:
      "Production SSR/RSC web apps pairing clean editorial interfaces with Framer Motion, Tailwind CSS, and modular routes.",
    code: `<TiltCard cursorLabel="OPEN">\n  <SceneViewport />\n</TiltCard>`,
    projects: ["ArogyaDesk", "InterviewX AI", "TechFest 3D"],
    highlights: ["App Router & Edge OG", "Framer Motion Springs", "Accessible Native Dialogs"],
  },
  {
    id: "threejs",
    title: "Three.js & WebGL",
    category: "Web & 3D Stack",
    accent: "#FF5226",
    summary:
      "Interactive 3D worlds built from Blender GLB scenes, RoomEnvironment reflections, procedural animations, and GSAP camera timelines.",
    code: `loader.load("/models/raj-studio.glb", (gltf) => {\n  scene.add(gltf.scene);\n});`,
    projects: ["TechFest 3D", "Portfolio 3D Studio"],
    highlights: ["Blender 5.3 -> GLB Pipeline", "ACESFilmic + Soft Shadows", "Dynamic CanvasTextures"],
  },
  {
    id: "flutter-dart",
    title: "Flutter & Dart",
    category: "Mobile & Ecosystem",
    accent: "#54C5F8",
    summary:
      "Cross-platform Material 3 Android & iOS companion apps with live Firestore sync, FCM alerts, and Android+macOS bridges.",
    code: `StreamBuilder<QuerySnapshot>(\n  stream: hostelFeed.snapshots(),\n  builder: (ctx, snap) => FeedView(snap),\n)`,
    projects: ["SLIET Hostel Hub", "SyncBridge"],
    highlights: ["Riverpod + Firestore Streams", "FCM Push Notifications", "Android ↔ macOS Clipboard Sync"],
  },
  {
    id: "cpp",
    title: "C / C++",
    category: "Embedded & Control",
    accent: "#659AD2",
    summary:
      "Low-level control logic, microcontroller firmware on Arduino/AVR, sensor calibration, and engineering computation at SLIET.",
    code: `while (sensor.available()) {\n  pid.compute(sensor.read());\n}`,
    projects: ["Instrumentation & AVR Labs"],
    highlights: ["Arduino / AVR Interfacing", "PID Control Loops", "Signal Conditioning Basics"],
  },
  {
    id: "fastapi",
    title: "FastAPI & AI",
    category: "Backend & Inference",
    accent: "#009688",
    summary:
      "Low-latency Python REST backends powering speech evaluation, clinical FHIR bundle export, and structured scoring.",
    code: `@app.post("/api/evaluate")\nasync def evaluate(payload: SessionInput):\n  return score_transcript(payload)`,
    projects: ["InterviewX AI", "ArogyaDesk"],
    highlights: ["Pydantic Validation", "Speech & Vision Inference", "PostgreSQL / Neon Integration"],
  },
  {
    id: "docker",
    title: "Docker, Postgres & Tooling",
    category: "Databases & Tooling",
    accent: "#2496ED",
    summary:
      "Containerized workflows, Neon serverless PostgreSQL, Firebase Firestore, Linux/macOS automation, and Git CI flows.",
    code: `docker compose up --build -d\nnpx prisma migrate deploy`,
    projects: ["InterviewX AI", "Mac Controller", "SLIET Hostel Hub"],
    highlights: ["Neon Postgres + Prisma", "Firebase & Firestore", "macOS System Automation"],
  },
];

export function findFlashcardForSkill(skillLabel: string): SkillFlashcardData {
  const lower = skillLabel.toLowerCase();
  const match = SKILL_FLASHCARDS.find((card) => {
    if (lower.includes("python") || lower.includes("yolo") || lower.includes("pyqt") || lower.includes("opencv")) {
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
    return (
      card.id === "docker" ||
      lower.includes("sql") ||
      lower.includes("docker") ||
      lower.includes("git") ||
      lower.includes("firebase") ||
      lower.includes("prisma")
    );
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
          <div className="flex items-center justify-between pr-12 text-[11px] font-mono uppercase tracking-[0.2em] text-foreground-subtle">
            <span>
              FLASHCARD · 0{idx + 1} / 0{SKILL_FLASHCARDS.length}
            </span>
            <span style={{ color: activeCard.accent }} className="font-semibold">
              {flipped ? "CODE & BUILDS" : "CONCEPT CARD"}
            </span>
          </div>

          {/* 3D Perspective Flip Container */}
          <div className="relative [perspective:1100px]">
            <motion.div
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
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
              className="relative min-h-[305px] sm:min-h-[275px] w-full cursor-pointer select-none"
            >
              {/* FRONT FACE */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
                className="absolute inset-0 rounded-2xl border border-border bg-background p-5 sm:p-6 flex flex-col justify-between shadow-inner"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      style={{ borderColor: activeCard.accent, color: activeCard.accent }}
                      className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full border"
                    >
                      {activeCard.category}
                    </span>
                    <Code2 className="w-4 h-4 text-foreground-subtle" />
                  </div>

                  <h1
                    id="skill-flashcard-title"
                    className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight pt-1"
                  >
                    {activeCard.title}
                  </h1>

                  <p className="text-sm text-foreground-muted leading-relaxed">
                    {activeCard.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between text-xs font-mono text-foreground-subtle">
                  <span>Tap card to flip for code &amp; projects</span>
                  <span className="inline-flex items-center gap-1.5 text-accent font-semibold">
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Flip</span>
                  </span>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="absolute inset-0 rounded-2xl border border-accent/50 bg-background p-5 sm:p-6 flex flex-col justify-between shadow-inner"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between text-xs font-mono text-foreground-subtle">
                    <span>{activeCard.title} {`// Snippet`}</span>
                    <span className="inline-flex items-center gap-1 text-accent">
                      <RotateCw className="w-3 h-3" />
                      <span>Front</span>
                    </span>
                  </div>

                  <pre className="rounded-xl border border-border bg-surface p-3.5 text-[11px] sm:text-xs font-mono text-foreground overflow-x-auto leading-relaxed">
                    <code>{activeCard.code}</code>
                  </pre>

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
                    Built:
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
              <span>{flipped ? "Show Front" : "Flip Card"}</span>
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
