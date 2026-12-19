"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Star,
  GitFork,
  GitBranch,
  Github,
  Globe,
  Sparkles,
  Activity,
  Smartphone,
  Cpu,
  Eye,
  Mic,
  Layers,
} from "lucide-react";
import Image from "next/image";
import { profile } from "@/data/profile";
import { GitHubRepository, getGitHubRepositories } from "@/lib/github";
import DialogModal from "./DialogModal";
import { Magnetic, TiltCard } from "./MotionPrimitives";

const REPO_FILTERS = [
  "All",
  "TypeScript",
  "Python",
  "Flutter / Dart",
  "JavaScript",
  "C++",
  "Other",
] as const;
type RepoFilterType = (typeof REPO_FILTERS)[number];

interface ProjectEntry {
  id: string;
  num: string;
  title: string;
  role: string;
  stack: string;
  metric: string;
  summary: string;
  architectureNote: string;
  highlights: string[];
  liveUrl: string;
  githubUrl: string;
  icon: typeof Sparkles;
  gradient: string;
}

const PROJECTS: ProjectEntry[] = [
  {
    id: "techfest-3d",
    num: "01",
    title: "TechFest 3D",
    role: "Interactive 3D festival site",
    stack: "Next.js · Three.js · R3F · GSAP",
    metric: "60 FPS WebGL",
    summary:
      "Interactive 3D WebGL portal engineered with React Three Fiber and GSAP featuring cinematic Earth/Mist/Ring viewports, scroll-choreographed cameras, and live workshop flows.",
    architectureNote:
      "GSAP ScrollTrigger writes normalized scroll progress directly into mutable Three.js refs so the R3F render loop runs at 60fps without triggering React re-renders.",
    highlights: [
      "Three.js & R3F Canvas",
      "GSAP Scroll Timelines",
      "Event & Workshop Flow",
      "Tailwind CSS + Next.js",
    ],
    liveUrl: "https://techfest-3d-pi.vercel.app",
    githubUrl: "https://github.com/rajaryan2204/techfest-3d",
    icon: Sparkles,
    gradient: "from-[#FF5226]/25 via-[#38BDF8]/15 to-transparent",
  },
  {
    id: "arogyadesk-sih2026",
    num: "02",
    title: "ArogyaDesk",
    role: "Multilingual patient intake",
    stack: "Next.js · Indic Voice NLP · FHIR R4",
    metric: "8m → 45s Intake",
    summary:
      "Multilingual First-Mile Clinical Intake & Decision-Support System built for Ministry of Ayush & AIIA (PS 26047), featuring 13 Indic voice inputs, AYUSH + Modern triage, and ABDM FHIR R4.",
    architectureNote:
      "Pairs 13-language speech/touch intake with deterministic Prakriti & Ashtavidha triage rules to export compliant ABDM FHIR R4 bundles in noisy OPD environments.",
    highlights: [
      "13 Indic Voice Intake",
      "AYUSH & Modern Triage",
      "ABDM FHIR R4 Export",
      "Ministry of Ayush PS 26047",
    ],
    liveUrl: "https://patient-case-taking-app.vercel.app",
    githubUrl: "https://github.com/rajaryan2204/arogyadesk-sih2026",
    icon: Activity,
    gradient: "from-[#10B981]/25 via-[#FF5226]/15 to-transparent",
  },
  {
    id: "sliet_hostel_hub",
    num: "03",
    title: "SLIET Hostel Hub",
    role: "Mobile Campus Companion",
    stack: "Flutter · Dart · Firebase · FCM",
    metric: "Android · iOS",
    summary:
      "Production Flutter + Firebase mobile companion for university hostel administration and students with real-time grievance tracking, digital mess menus, and FCM alerts.",
    architectureNote:
      "Uses Riverpod state management over Firestore real-time snapshots with domain-restricted student authentication and automated Firebase Cloud Messaging triggers.",
    highlights: [
      "Material 3 Mobile UI",
      "Firebase Auth & Firestore",
      "FCM Push Alerts",
      "Grievance & Mess Ops",
    ],
    liveUrl: "https://github.com/rajaryan2204/sliet_hostel_hub",
    githubUrl: "https://github.com/rajaryan2204/sliet_hostel_hub",
    icon: Smartphone,
    gradient: "from-[#38BDF8]/25 via-[#6366F1]/15 to-transparent",
  },
  {
    id: "interviewx-ai",
    num: "04",
    title: "InterviewX AI",
    role: "AI interview practice",
    stack: "Next.js · FastAPI · PostgreSQL",
    metric: "Real-Time Eval",
    summary:
      "Practice technical interviews by voice or text, solve coding problems and review saved answers alongside AI feedback.",
    architectureNote:
      "A Next.js client connects to FastAPI and PostgreSQL. The app saves answers separately from evaluations, so a candidate can retry unavailable feedback without repeating the interview.",
    highlights: [
      "Coding & System Design Mocks",
      "Voice practice",
      "Python and JavaScript execution",
      "Feedback retry",
    ],
    liveUrl: "https://interviewx-ai-one.vercel.app",
    githubUrl: "https://github.com/rajaryan2204/interviewx-ai",
    icon: Cpu,
    gradient: "from-[#A855F7]/25 via-[#FF5226]/15 to-transparent",
  },
  {
    id: "slietvoice",
    num: "05",
    title: "SLIET Voice",
    role: "Campus Feedback Platform",
    stack: "TypeScript · Next.js · Prisma",
    metric: "slietvoice.in",
    summary:
      "Full-stack campus portal and voice-integrated student feedback platform for SLIET grievance escalation, anonymous reporting, and live campus polls.",
    architectureNote:
      "Role-based moderation pipeline backed by Prisma ORM and PostgreSQL separates anonymous student submissions from verified campus news feeds.",
    highlights: [
      "Role-Based Moderation",
      "Anonymous Reporting",
      "Live Campus Polls",
      "Verified News Board",
    ],
    liveUrl: "https://www.slietvoice.in",
    githubUrl: "https://github.com/rajaryan2204/slietvoice",
    icon: Globe,
    gradient: "from-[#F59E0B]/25 via-[#FF5226]/15 to-transparent",
  },
  {
    id: "VisionX",
    num: "06",
    title: "VisionX",
    role: "Desktop Computer Vision",
    stack: "Python · PyQt6 · OpenCV · YOLOv8",
    metric: "< 30 ms Inference",
    summary:
      "Desktop AI computer vision assistant for real-time object tracking, multi-region screen bounding, and automated visual triggers with sub-30ms inference.",
    architectureNote:
      "Decouples screen capture and YOLOv8 tensor inference into an isolated PyQt6 worker thread with bounded ring-buffer frame dropping to keep GUI controls instant.",
    highlights: [
      "YOLOv8 Real-Time Tracking",
      "PyQt6 Non-Blocking GUI",
      "OpenCV ROI Pipeline",
      "Visual Triggers",
    ],
    liveUrl: "https://github.com/rajaryan2204/VisionX",
    githubUrl: "https://github.com/rajaryan2204/VisionX",
    icon: Eye,
    gradient: "from-[#EF4444]/25 via-[#F59E0B]/15 to-transparent",
  },
  {
    id: "SyncBridge",
    num: "07",
    title: "SyncBridge",
    role: "Cross-Device LAN Bridge",
    stack: "TypeScript · Android · macOS",
    metric: "< 50 ms LAN",
    summary:
      "Cross-device ecosystem connecting Android and macOS for instantaneous bi-directional clipboard sync, remote screen lock, and system volume triggers.",
    architectureNote:
      "Event-driven local-subnet socket transport eliminates cloud round-trips and keeps clipboard payloads inside the user's LAN.",
    highlights: [
      "Sub-50ms Clipboard Sync",
      "Android + macOS Bridge",
      "Remote Screen Lock",
      "LAN Security",
    ],
    liveUrl: "https://github.com/rajaryan2204/SyncBridge",
    githubUrl: "https://github.com/rajaryan2204/SyncBridge",
    icon: Layers,
    gradient: "from-[#14B8A6]/25 via-[#38BDF8]/15 to-transparent",
  },
  {
    id: "RajJarvis",
    num: "08",
    title: "RajJarvis",
    role: "AI Voice Assistant",
    stack: "Python · SpeechRecognition",
    metric: "Desktop Core",
    summary:
      "Custom Python AI voice assistant for desktop task automation, continuous speech recognition, command parsing, and conversational execution.",
    architectureNote:
      "Modular command-intent parser maps desktop audio triggers to OS-level automation scripts and speech synthesis.",
    highlights: [
      "Voice Command Parser",
      "Speech Synthesis",
      "Desktop Automation",
      "Modular Python Core",
    ],
    liveUrl: "https://github.com/rajaryan2204/RajJarvis",
    githubUrl: "https://github.com/rajaryan2204/RajJarvis",
    icon: Mic,
    gradient: "from-[#FF5226]/25 via-[#EC4899]/15 to-transparent",
  },
];

export default function Projects() {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [offline, setOffline] = useState(false);
  const [loading, setLoading] = useState(true);
  const [repoFilter, setRepoFilter] = useState<RepoFilterType>("All");
  const [allRepos, setAllRepos] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    null,
  );

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const res = await getGitHubRepositories(profile.username);
      if (!active) return;
      setOffline(!!res.isPlaceholder || !!res.error);
      if (res.repositories?.length) {
        setRepositories(res.repositories);
      }
      setLoading(false);
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const filteredRepos = useMemo(() => {
    if (repoFilter === "All") return repositories;
    return repositories.filter((repo) => {
      const effectiveLang = (
        profile.projectLanguages[repo.name] ||
        repo.language ||
        ""
      ).toLowerCase();
      if (repoFilter === "Flutter / Dart") {
        return (
          effectiveLang.includes("flutter") || effectiveLang.includes("dart")
        );
      }
      if (repoFilter === "Other") {
        const std = [
          "javascript",
          "typescript",
          "python",
          "c++",
          "c",
          "flutter",
          "dart",
        ];
        return !std.some((l) => effectiveLang.includes(l));
      }
      return effectiveLang.includes(repoFilter.toLowerCase());
    });
  }, [repositories, repoFilter]);

  const featured = [PROJECTS[3], PROJECTS[0], PROJECTS[1]];
  const images = ["interview", "techfest", "arogya"];
  return (
    <section id="projects" className="bound showcase">
      <div className="space-y-14">
        <div>
          <div className="work-head">
            <h2>
              Selected projects<span>.</span>
            </h2>
            <button
              aria-expanded={expanded}
              aria-controls="more-projects"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded
                ? "Show featured"
                : "All projects (" + PROJECTS.length + ")"}{" "}
              <ArrowUpRight size={18} />
            </button>
          </div>
          <div className="features">
            {featured.map((project, i) => (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="project"
              >
                <div className="cover">
                  <Image
                    src={"/work/" + images[i] + ".jpg"}
                    alt=""
                    width={1320}
                    height={855}
                    unoptimized
                  />
                </div>
                <div className="project-title">
                  {project.title} <ArrowUpRight size={21} />
                </div>
                <p>{project.role}</p>
              </button>
            ))}
          </div>
          <div id="more-projects" hidden={!expanded}>
            {PROJECTS.filter((p) => !featured.includes(p)).map((p) => (
              <button key={p.id} onClick={() => setSelectedProject(p)}>
                <p.icon size={22} />
                <strong>{p.title}</strong>
                <span>{p.role}</span>
                <ArrowUpRight size={20} />
              </button>
            ))}
          </div>
        </div>
        {/* Open-Source GitHub Repo Strip */}
        <div className="pt-10 border-t border-border space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-accent font-semibold block">
                {offline ? "PROJECT ARCHIVE" : "GITHUB ARCHIVE"}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                Public repositories ({loading ? "…" : repositories.length})
              </h3>
            </div>

            {!loading && repositories.length > 0 && (
              <div className="flex-balance gap-1.5">
                {REPO_FILTERS.map((filter) => {
                  const active = repoFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => {
                        setRepoFilter(filter);
                        setAllRepos(false);
                      }}
                      aria-pressed={active}
                      className={`text-xs px-3 py-1.5 rounded-full border font-mono transition-colors cursor-pointer ${
                        active
                          ? "bg-accent text-white border-accent font-semibold"
                          : "bg-surface border-border text-foreground-muted hover:text-foreground hover:border-accent"
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((sk) => (
                <div
                  key={sk}
                  className="p-5 rounded-2xl border border-border bg-surface animate-pulse space-y-3"
                >
                  <div className="h-4 bg-surface-subtle rounded w-2/3" />
                  <div className="h-3 bg-surface-subtle rounded w-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {!filteredRepos.length && (
                <p className="text-foreground-muted">
                  No matching repositories.{" "}
                  <a className="underline" href={profile.social.github}>
                    Visit GitHub
                  </a>
                </p>
              )}
              {filteredRepos.slice(0, allRepos ? undefined : 6).map((repo) => (
                <TiltCard key={repo.id} cursorLabel="CODE">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-full p-5 rounded-2xl border border-border bg-surface hover:border-accent transition-colors flex flex-col justify-between gap-3 group min-w-0"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <GitBranch className="w-3.5 h-3.5 text-accent shrink-0" />
                          <span className="text-sm font-mono font-medium text-foreground group-hover:text-accent transition-colors truncate">
                            {repo.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-background border border-border text-foreground-subtle shrink-0">
                          {profile.projectLanguages[repo.name] ||
                            repo.language ||
                            "Code"}
                        </span>
                      </div>

                      <p className="text-xs text-foreground-muted leading-relaxed line-clamp-2">
                        {repo.description ||
                          "Public software repository by Raj Aryan."}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-border/70 flex items-center justify-between text-xs font-mono text-foreground-subtle">
                      <div className="flex items-center gap-3">
                        {!offline && (
                          <>
                            <span className="inline-flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 text-accent" />
                              <span>{repo.stargazers_count}</span>
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="w-3.5 h-3.5" />
                              <span>{repo.forks_count}</span>
                            </span>
                          </>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 text-foreground-muted group-hover:text-accent transition-colors">
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                </TiltCard>
              ))}
            </div>
          )}
          {filteredRepos.length > 6 && (
            <button
              className="sub-link text-sm font-bold"
              aria-expanded={allRepos}
              onClick={() => setAllRepos(!allRepos)}
            >
              {allRepos
                ? "Show fewer repositories"
                : "Show all " + filteredRepos.length + " repositories"}
            </button>
          )}
        </div>
      </div>

      {/* Native Case Study Dialog */}
      <DialogModal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        labelledBy="case-study-title"
        maxWidthClass="max-w-2xl"
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="space-y-2 pr-10 border-b border-border pb-4">
              <div className="flex items-center gap-2 text-xs font-mono text-accent">
                <span>Project {selectedProject.num}</span>
                <span>·</span>
                <span>{selectedProject.role}</span>
              </div>
              <h1
                id="case-study-title"
                className="font-display text-2xl sm:text-3xl font-bold text-foreground"
              >
                {selectedProject.title}
              </h1>
              <p className="text-xs font-mono text-foreground-subtle">
                {selectedProject.stack}
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-sm sm:text-base text-foreground-muted leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="p-4 rounded-xl border border-border bg-background space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-accent font-semibold block">
                  System Architecture
                </span>
                <p className="text-xs sm:text-sm text-foreground leading-relaxed font-mono">
                  {selectedProject.architectureNote}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedProject.highlights.map((h) => (
                  <div
                    key={h}
                    className="px-3 py-2 rounded-lg border border-border bg-background text-xs font-mono text-foreground"
                  >
                    ✓ {h}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
              {selectedProject.liveUrl.startsWith("http") &&
              !selectedProject.liveUrl.includes("github.com") ? (
                <Magnetic>
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-accent text-white text-xs font-mono font-semibold hover:bg-accent-hover transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Open Live App</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </Magnetic>
              ) : (
                <span className="text-xs font-mono text-foreground-subtle">
                  Desktop / Mobile Repository Build
                </span>
              )}

              <Magnetic>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-border bg-background hover:border-foreground text-xs font-mono text-foreground transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>View GitHub Source ↗</span>
                </a>
              </Magnetic>
            </div>
          </div>
        )}
      </DialogModal>
    </section>
  );
}
