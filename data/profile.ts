/**
 * ===================================================================
 * PROFILE CONFIGURATION
 * ===================================================================
 * Edit your personal information, skills, and links below.
 * Everything on the website updates automatically from this file!
 */

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
  details: string;
  coursework: string[];
}

export interface JourneyItem {
  year: string;
  title: string;
  description: string;
  tag?: string;
}

export interface Profile {
  name: string;
  displayName: string;
  username: string; // Your GitHub username for live API fetching
  email: string;
  phone?: string;
  location: string;
  timezone: string;
  resumeUrl: string;
  bio: string;
  aboutText: string[];
  education: EducationItem[];
  interests: string[];
  social: {
    github: string;
    linkedin: string;
    instagram?: string;
    twitter?: string;
  };
  skills: {
    languages: string[];
    web: string[];
    engineeringAndEmbedded: string[];
    tools: string[];
  };
  currently: {
    building: string;
    learning: string;
    exploring: string;
    reading: string;
  };
  projectLiveUrls: Record<string, string>;
  projectDescriptions: Record<string, string>;
  projectLanguages: Record<string, string>;
  projectHighlights: Record<string, string[]>;
  journey: JourneyItem[];
}

export const profile: Profile = {
  // --- Personal Info ---
  name: "Raj Aryan",
  displayName: "Raj Aryan",

  // GitHub username connected directly to live API
  username: "rajaryan2204",

  // Contact email
  email: "raj.aryan9242@gmail.com",
  location: "India",
  timezone: "IST (UTC+5:30)",
  resumeUrl: "/resume",

  // Short bio statement for hero
  bio: "Engineering student at SLIET building native Mac apps, AI tools and interactive websites.",

  // About section narrative
  aboutText: [
    "I study Instrumentation and Control Engineering at SLIET in Longowal. I like working on software that connects directly to hardware, from cameras to game controllers.",
    "I built PixelRush in Swift to bring setup, graphics presets and controller settings into one Mac app. With VisionX, I used the Apple Silicon GPU to track objects across live camera feeds.",
    "On campus, I built SLIET Hostel Hub for mess menus and complaint updates, and TechFest 3D for event discovery and workshop registration. My other projects include voice interviews, multilingual patient intake and desktop automation."
  ],

  // Academic Education Details
  education: [
    {
      degree: "Diploma in Engineering (1st Year)",
      field: "Instrumentation and Control Engineering",
      institution: "Sant Longowal Institute of Engineering & Technology (SLIET)",
      period: "2026 — Present (1st Year)",
      details: "1st year technical engineering curriculum focusing on engineering sciences, circuit fundamentals, computing architectures, and introduction to instrumentation and control concepts.",
      coursework: [
        "Applied Physics & Electrical Sciences",
        "Introduction to Control & Instrumentation",
        "Basic Electronics & Circuit Fundamentals",
        "C / C++ & Python Programming",
        "Digital Logic & Engineering Mathematics",
        "Computer Fundamentals & Systems"
      ]
    }
  ],

  // Currently interested in topics
  interests: [
    "Instrumentation & Control Systems",
    "Computer Vision & AI (YOLO / OpenCV)",
    "Cross-Device Ecosystems (Android + macOS)",
    "Embedded Systems & Microcontrollers",
    "Full-Stack Web Architecture (Next.js / TS)",
    "Industrial Automation & Robotics"
  ],

  // Social links
  social: {
    github: "https://github.com/rajaryan2204",
    linkedin: "https://www.linkedin.com/in/raj-aryan2204/",
    instagram: "https://instagram.com/",
    twitter: "https://twitter.com/",
  },

  // Technical skills
  skills: {
    languages: [
      "TypeScript",
      "JavaScript",
      "Python",
      "Dart", "Swift", "Kotlin", "HTML", "CSS",
      "C++",
      "C",
      "SQL"
    ],
    web: [
      "Next.js (App Router)",
      "React",
      "Three.js / React Three Fiber",
      "GSAP",
      "Tailwind CSS v4",
      "FastAPI",
      "Prisma ORM",
      "REST APIs"
    ],
    engineeringAndEmbedded: [
      "SwiftUI & AppKit", "Flutter & Material 3", "Riverpod", "PyTorch MPS", "SpeechRecognition",
      "OpenCV & YOLOv8",
      "PyQt6 Desktop GUI",
      "Control Systems Basics",
      "Sensors & Circuit Prototyping",
      "Microcontrollers (Arduino / AVR)",
      "Industrial Automation Concepts"
    ],
    tools: [
      "Git",
      "GitHub",
      "PostgreSQL (Neon Cloud)",
      "Firebase & Firestore", "Firebase Cloud Messaging", "Supabase", "Vercel",
      "Docker",
      "Linux / macOS",
      "VS Code",
      "Postman"
    ]
  },

  // Personal "Currently" status
  currently: {
    building: "PixelRush, a native game launcher for Apple Silicon Macs",
    learning: "Advanced 3D WebGL Shaders, Flutter state architectures, and Control Systems",
    exploring: "Indic Voice AI integration, Edge Computer Vision, and Cross-Platform Sockets",
    reading: "Process Instrumentation principles and production system design patterns"
  },

  // Direct Live App / Demo Links for projects
  projectLiveUrls: {
    "pixelrush": "https://pixelrush-mac.vercel.app",
    "techfest-3d": "https://techfest-3d-pi.vercel.app",
    "arogyadesk-sih2026": "https://patient-case-taking-app.vercel.app",
    "interviewx-ai": "https://interviewx.in",
    "slietvoice": "https://github.com/rajaryan2204/slietvoice",
    "VisionX": "https://github.com/rajaryan2204/VisionX",
    "SyncBridge": "https://github.com/rajaryan2204/SyncBridge",
    "RajJarvis": "https://github.com/rajaryan2204/RajJarvis",
    "mac-controller": "https://github.com/rajaryan2204/mac-controller"
  },

  // Professional Curated Descriptions for GitHub Projects
  projectDescriptions: {
    "pixelrush": "PixelRush for Mac brings game setup, graphics and controller settings into one native app.",
    "techfest-3d": "TechFest 3D — Interactive 3D WebGL portal engineered with Next.js, React Three Fiber, Three.js, and GSAP featuring cinematic Earth/Mist/Ring viewports, dynamic scroll animations, and event management.",
    "arogyadesk-sih2026": "ArogyaDesk (SIH 2026) — Multilingual First-Mile Clinical Intake & Decision-Support System developed for Smart India Hackathon 2026 (PS 26047 · Ministry of Ayush & AIIA), featuring 13 Indic voice inputs, AYUSH + Modern triage, and ABDM FHIR R4 standards.",
    "sliet_hostel_hub": "SLIET Hostel Hub — Production-ready Flutter + Firebase mobile companion for university hostel administration and students, featuring grievance resolution, digital mess menus, notice boards, and FCM push notifications.",
    "interviewx-ai": "InterviewX AI — Production-grade AI-powered SaaS platform with Next.js 15, FastAPI, and PostgreSQL for simulated coding & system design interviews with real-time speech evaluation and interactive scoring.",
    "slietvoice": "CampusVoice / SLIET Voice — Full-stack campus portal and voice-integrated student feedback platform engineered with Next.js, TypeScript, and Prisma ORM for college grievance management, polls, and news boards.",
    "VisionX": "VisionX — Desktop AI computer vision assistant built with Python, PyQt6, OpenCV, and YOLOv8 for real-time object detection, screen region tracking, and visual task automation.",
    "SyncBridge": "SyncBridge — Cross-device ecosystem application connecting Android and macOS for instantaneous bi-directional clipboard sync, remote screen lock, and system volume control.",
    "RajJarvis": "RajJarvis — Custom AI voice assistant in Python for system task automation, speech recognition, command execution, and conversational AI interactions.",
    "mac-controller": "Mac Controller — Lightweight macOS system automation utility for programmatic control of media playback, volume, and display triggers."
  },

  // Key Feature Highlights per Project
  projectHighlights: {
    "techfest-3d": ["Three.js & R3F 3D Canvas", "GSAP Scroll Timelines", "Techfest Events & Workshops", "Tailwind CSS v4 & Next.js"],
    "arogyadesk-sih2026": ["SIH 2026 (Ministry of Ayush)", "13 Indic Voice Intake", "AYUSH & Modern Clinical Triage", "ABDM & FHIR R4 Compliant"],
    "sliet_hostel_hub": ["Flutter & Material 3 Mobile UI", "Firebase Auth & Firestore", "FCM Push Notifications", "Hostel Grievance & Mess System"],
    "interviewx-ai": ["AI Coding & System Design Mocks", "Real-Time Speech Evaluation", "FastAPI & PostgreSQL Backend", "Interactive Scoring Matrix"],
    "slietvoice": ["Role-based grievance flow", "Anonymous reporting", "Live campus polls", "Verified news board"],
    "VisionX": ["YOLOv8 real-time detection", "PyQt6 desktop UI", "OpenCV video processing", "Task automation"],
    "SyncBridge": ["Sub-50ms clipboard sync", "Android + macOS ecosystem", "Remote lock trigger", "Local network security"],
    "RajJarvis": ["Voice command parser", "Speech synthesis", "Desktop automation", "Python AI backend"],
    "mac-controller": ["System volume control", "Media playback hooks", "macOS AppleScript triggers"]
  },

  // Custom Language mappings for repos with mixed/unspecified languages
  projectLanguages: {
    "techfest-3d": "TypeScript / Three.js",
    "arogyadesk-sih2026": "TypeScript / Next.js",
    "sliet_hostel_hub": "Flutter / Dart",
    "SyncBridge": "TypeScript / Android",
    "interviewx-ai": "TypeScript / Python",
    "interviewx-ai-private": "TypeScript / Python",
    "slietvoice": "TypeScript / Next.js",
    "mac-controller": "Python",
    "VisionX": "Python",
    "RajJarvis": "Python"
  },

  // Journey & milestones
  journey: [
    {
      year: "2026",
      title: "Smart India Hackathon 2026 & 3D Web Innovations",
      description: "Selected for SIH 2026 (Problem Statement PS 26047 · Ministry of Ayush / AIIA) with ArogyaDesk. Engineered TechFest 3D interactive WebGL portal with Three.js & GSAP, and developed SLIET Hostel Hub with Flutter & Firebase.",
      tag: "Hackathons & Systems"
    },
    {
      year: "2026",
      title: "Joined SLIET — 1st Year Diploma in Instrumentation & Control",
      description: "Commenced formal engineering studies at SLIET while actively developing AI vision software (VisionX), campus platforms (slietvoice), and ecosystem apps (SyncBridge).",
      tag: "Academic & Tech"
    },
    {
      year: "2025",
      title: "AI Voice Assistants & Desktop Automation",
      description: "Developed RajJarvis voice assistant and modular tools for desktop & cross-device systems.",
      tag: "Engineering Projects"
    },
    {
      year: "2024",
      title: "Foundations in Programming & Web Development",
      description: "Explored core algorithms, C/C++ syntax, Python scripting, and modern web frameworks.",
      tag: "Self-Taught"
    }
  ]
};
