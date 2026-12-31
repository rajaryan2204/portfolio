import {
  Sparkles,
  Activity,
  Smartphone,
  Cpu,
  Globe,
  Eye,
  Layers,
  Mic, Gamepad2,
} from "lucide-react";
export interface ProjectEntry {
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
  githubUrl?: string;
  icon: typeof Sparkles;
  gradient: string;
}

export const PROJECTS: ProjectEntry[] = [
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
    liveUrl: "",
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
    liveUrl: "https://interviewx.in",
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
    liveUrl: "https://github.com/rajaryan2204/slietvoice",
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
  {
    id: "pixelrush",
    num: "09",
    title: "PixelRush",
    role: "Game launcher for Apple Silicon",
    stack: "Swift · SwiftUI · AppKit · Combine",
    metric: "Native macOS app",
    summary: "A native Mac launcher that guides players through setup and keeps graphics, controller settings and save files in one place. Players bring their own compatible games.",
    architectureNote: "AppKit manages the launcher window, SwiftUI renders the controls and Combine keeps setup progress in sync. Players can select graphics presets and enable 2× frame generation on supported Macs.",
    highlights: ["Guided setup", "Graphics presets", "Controller settings", "1080p output"],
    liveUrl: "https://pixelrush-mac.vercel.app",
    icon: Gamepad2,
    gradient: "from-[#FF5226]/25 via-[#F2AE66]/15 to-transparent",
  },
];
