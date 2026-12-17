"use client";

import Link from "next/link";
import { ArrowLeft, Printer, Mail, Github, Linkedin, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { Magnetic } from "../components/MotionPrimitives";

export default function ResumePage() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="min-h-dvh bg-background py-8 px-4 sm:px-6 font-sans text-foreground">
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Magnetic>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-surface text-xs font-mono font-medium hover:border-accent hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>
        </Magnetic>

        <Magnetic>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-accent text-white text-xs font-mono font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save as PDF</span>
          </button>
        </Magnetic>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto bg-white text-[#121210] border border-border p-8 sm:p-12 rounded-2xl shadow-xl print:shadow-none print:border-none print:p-0 print:m-0 space-y-6"
      >
        <header className="border-b-2 border-[#121210] pb-5 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121210]">
                Raj Aryan
              </h1>
              <p className="text-sm font-medium text-[#56534C]">
                Instrumentation &amp; Control Engineering Student · Software Developer
              </p>
            </div>
            <span className="text-xs font-mono text-[#7B766C]">
              India (IST UTC+5:30)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#56534C] pt-1">
            <a href="mailto:raj.aryan9242@gmail.com" className="hover:text-[#E64820] flex items-center gap-1 underline">
              <Mail className="w-3 h-3" />
              <span>raj.aryan9242@gmail.com</span>
            </a>
            <span>·</span>
            <a href="https://github.com/rajaryan2204" target="_blank" rel="noopener noreferrer" className="hover:text-[#E64820] flex items-center gap-1 underline">
              <Github className="w-3 h-3" />
              <span>github.com/rajaryan2204</span>
            </a>
            <span>·</span>
            <a href="https://www.linkedin.com/in/raj-aryan2204/" target="_blank" rel="noopener noreferrer" className="hover:text-[#E64820] flex items-center gap-1 underline">
              <Linkedin className="w-3 h-3" />
              <span>linkedin.com/in/raj-aryan2204</span>
            </a>
            <span>·</span>
            <a href="https://rajaryan2204.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-[#E64820] flex items-center gap-1 underline">
              <Globe className="w-3 h-3" />
              <span>rajaryan2204.vercel.app</span>
            </a>
          </div>
        </header>

        <section className="space-y-2">
          <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#E64820] border-b border-[#D8D3C6] pb-1">
            Education
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pt-1">
            <div>
              <h3 className="text-base font-semibold text-[#121210]">
                Sant Longowal Institute of Engineering &amp; Technology (SLIET)
              </h3>
              <p className="text-xs text-[#56534C] font-medium">
                Diploma in Instrumentation and Control Engineering (1st Year)
              </p>
            </div>
            <span className="text-xs font-mono text-[#7B766C]">
              2026 — Present
            </span>
          </div>
          <p className="text-xs text-[#56534C] leading-relaxed">
            <span className="font-semibold text-[#121210]">Relevant Coursework:</span> Applied Physics &amp; Electrical Sciences, Circuit Analysis, Introduction to Instrumentation &amp; Transducers, C/C++ Programming, Digital Logic, Control Systems Fundamentals.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#E64820] border-b border-[#D8D3C6] pb-1">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs leading-relaxed pt-1">
            <div>
              <span className="font-bold text-[#121210]">Programming Languages:</span>
              <p className="text-[#56534C] font-mono">TypeScript, JavaScript, Python, Dart, C, C++, SQL</p>
            </div>
            <div>
              <span className="font-bold text-[#121210]">Web &amp; 3D Engineering:</span>
              <p className="text-[#56534C] font-mono">Next.js (App Router), React, Three.js / R3F, GSAP, Tailwind CSS, FastAPI</p>
            </div>
            <div>
              <span className="font-bold text-[#121210]">Mobile &amp; AI Systems:</span>
              <p className="text-[#56534C] font-mono">Flutter &amp; Material 3, OpenCV, YOLOv8, PyQt6, Control Systems, Microcontrollers</p>
            </div>
            <div>
              <span className="font-bold text-[#121210]">Databases &amp; DevOps:</span>
              <p className="text-[#56534C] font-mono">PostgreSQL (Neon), Firebase &amp; Firestore, Docker, Git, GitHub, Linux, Vercel</p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#E64820] border-b border-[#D8D3C6] pb-1">
            Featured Engineering Projects
          </h2>

          <div className="space-y-3.5 pt-1">
            <div className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="text-sm font-semibold text-[#121210]">
                  TechFest 3D <span className="text-[#7B766C] font-normal font-mono text-xs">| Next.js, Three.js, React Three Fiber, GSAP</span>
                </h3>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <a href="https://techfest-3d-pi.vercel.app" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#E64820]">Live Demo ↗</a>
                  <span>·</span>
                  <a href="https://github.com/rajaryan2204/techfest-3d" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#E64820]">Source ↗</a>
                </div>
              </div>
              <ul className="text-xs text-[#56534C] list-disc pl-4 space-y-0.5 leading-relaxed">
                <li>Engineered an interactive 3D WebGL portal for college techfest with cinematic Three.js viewports and GSAP scroll timelines.</li>
                <li>Built dynamic workshop registration, event browsing, and sponsor modules with Tailwind CSS and Next.js.</li>
              </ul>
            </div>

            <div className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="text-sm font-semibold text-[#121210]">
                  ArogyaDesk (SIH 2026) <span className="text-[#7B766C] font-normal font-mono text-xs">| Next.js, Indic Voice NLP, AYUSH + Modern Triage</span>
                </h3>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <a href="https://patient-case-taking-app.vercel.app" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#E64820]">Live Demo ↗</a>
                  <span>·</span>
                  <a href="https://github.com/rajaryan2204/arogyadesk-sih2026" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#E64820]">Source ↗</a>
                </div>
              </div>
              <ul className="text-xs text-[#56534C] list-disc pl-4 space-y-0.5 leading-relaxed">
                <li>Developed for SIH 2026 PS 26047 (Ministry of Ayush / AIIA) to solve OPD overcrowding by reducing intake time from 8 mins to 45s.</li>
                <li>Implemented 13 Indic language voice/touch intake, Prakriti &amp; Ashtavidha Ayurvedic triage, and ABDM FHIR R4 compliance.</li>
              </ul>
            </div>

            <div className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="text-sm font-semibold text-[#121210]">
                  SLIET Hostel Hub <span className="text-[#7B766C] font-normal font-mono text-xs">| Flutter, Dart, Firebase, Riverpod</span>
                </h3>
                <a href="https://github.com/rajaryan2204/sliet_hostel_hub" target="_blank" rel="noopener noreferrer" className="text-xs font-mono underline hover:text-[#E64820]">Source ↗</a>
              </div>
              <ul className="text-xs text-[#56534C] list-disc pl-4 space-y-0.5 leading-relaxed">
                <li>Created a Flutter mobile app for hostel administration and students with Material 3 UI and Riverpod state management.</li>
                <li>Integrated Firebase Auth, Firestore real-time complaints tracking, mess menus, and push notifications.</li>
              </ul>
            </div>

            <div className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="text-sm font-semibold text-[#121210]">
                  InterviewX AI <span className="text-[#7B766C] font-normal font-mono text-xs">| Next.js 15, FastAPI, Python, PostgreSQL, Docker</span>
                </h3>
                <a href="https://interviewx-ai-one.vercel.app" target="_blank" rel="noopener noreferrer" className="text-xs font-mono underline hover:text-[#E64820]">Live Demo ↗</a>
              </div>
              <ul className="text-xs text-[#56534C] list-disc pl-4 space-y-0.5 leading-relaxed">
                <li>Built an AI interview platform for coding and system design mock interviews with real-time speech evaluation.</li>
                <li>Architected an asynchronous FastAPI + SQLAlchemy 2.0 backend with PostgreSQL 16 and Docker containerization.</li>
              </ul>
            </div>

            <div className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="text-sm font-semibold text-[#121210]">
                  SLIET Voice (CampusVoice) <span className="text-[#7B766C] font-normal font-mono text-xs">| Next.js, TypeScript, Prisma, PostgreSQL</span>
                </h3>
                <a href="https://www.slietvoice.in" target="_blank" rel="noopener noreferrer" className="text-xs font-mono underline hover:text-[#E64820]">Live Demo ↗</a>
              </div>
              <ul className="text-xs text-[#56534C] list-disc pl-4 space-y-0.5 leading-relaxed">
                <li>Built a full-stack grievance escalation and live campus polling portal for SLIET students with role-based moderation.</li>
              </ul>
            </div>

            <div className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="text-sm font-semibold text-[#121210]">
                  VisionX &amp; SyncBridge <span className="text-[#7B766C] font-normal font-mono text-xs">| Python, PyQt6, YOLOv8, TypeScript, Android/macOS</span>
                </h3>
                <a href="https://github.com/rajaryan2204/VisionX" target="_blank" rel="noopener noreferrer" className="text-xs font-mono underline hover:text-[#E64820]">GitHub ↗</a>
              </div>
              <ul className="text-xs text-[#56534C] list-disc pl-4 space-y-0.5 leading-relaxed">
                <li>Engineered VisionX for real-time YOLOv8 object tracking (sub-30ms inference) and SyncBridge for sub-50ms Android–macOS clipboard sync.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#E64820] border-b border-[#D8D3C6] pb-1">
            Competitions &amp; Certifications
          </h2>
          <div className="space-y-1.5 pt-1 text-xs leading-relaxed">
            <div className="flex justify-between gap-2">
              <span className="font-semibold text-[#121210]">Google AI Essentials — Google (Coursera: GRWZTXD42969)</span>
              <a href="https://coursera.org/verify/specialization/GRWZTXD42969" target="_blank" rel="noopener noreferrer" className="font-mono underline hover:text-[#E64820] shrink-0">
                Verified Credential ↗
              </a>
            </div>
            <div className="flex justify-between gap-2">
              <span className="font-semibold text-[#121210]">LinkedIn Verified Licenses &amp; Certifications</span>
              <a href="https://www.linkedin.com/in/raj-aryan2204/details/certifications/" target="_blank" rel="noopener noreferrer" className="font-mono underline hover:text-[#E64820] shrink-0">
                Verify on LinkedIn ↗
              </a>
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
