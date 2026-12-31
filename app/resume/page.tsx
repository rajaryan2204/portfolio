"use client";

import resume from "@/data/resume.json";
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

        <a href="/Raj_Aryan_Resume.pdf" download className="underline font-semibold text-sm">Download PDF</a>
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
                Software Developer · macOS, Full-Stack Web &amp; AI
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
            <a href="https://rajaryancodes.me" target="_blank" rel="noopener noreferrer" className="hover:text-[#E64820] flex items-center gap-1 underline">
              <Globe className="w-3 h-3" />
              <span>rajaryancodes.me</span>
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

        <section className="space-y-4">
          <h2 className="font-mono font-bold uppercase tracking-widest text-[#963713] border-b pb-1 text-sm">Selected projects</h2>
          {resume.projects.map(project => (
            <article key={project.title} className="break-inside-avoid">
              <div className="flex items-baseline flex-wrap gap-x-3">
                <h3 className="font-bold">{project.title}</h3>
                <span className="text-sm text-[#56534C]">{project.role}</span>
                {Object.entries(project.links).map(([name,url]) => url &&
                  <a key={name} href={url} className="underline text-xs text-[#963713]">{name}</a>)}
              </div>
              <p className="text-sm leading-relaxed mt-1">{project.description}</p>
            </article>
          ))}
        </section>
        <section className="space-y-2 break-inside-avoid">
          <h2 className="font-mono font-bold uppercase tracking-widest text-[#963713] border-b pb-1 text-sm">Technical skills</h2>
          {resume.skills.map(([name,items]) => <p key={name} className="text-sm"><strong>{name}</strong> · {items}</p>)}
        </section>
        <section className="space-y-2 break-inside-avoid">
          <h2 className="font-mono font-bold uppercase tracking-widest text-[#963713] border-b pb-1 text-sm">Achievements</h2>
          {resume.achievements.map(line => <p key={line} className="text-sm">{line}</p>)}
        </section>
        <section className="space-y-2">
          <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#E64820] border-b border-[#D8D3C6] pb-1">
            Certifications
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
