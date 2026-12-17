"use client";

import { useState, useEffect } from "react";
import { ArrowDown, ArrowUpRight, Copy, Check } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { profile } from "@/data/profile";
import HeroLanguageDock from "./HeroLanguageDock";
import { Magnetic, RevealLine } from "./MotionPrimitives";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [repoCount, setRepoCount] = useState(15);

  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${mouseX}px ${mouseY}px, rgb(var(--accent-rgb) / 0.08), transparent 65%)`;

  useEffect(() => {
    fetch("/api/github")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.repositories?.length) {
          setRepoCount(data.repositories.length);
        }
      })
      .catch(() => {});
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-[calc(100dvh-4rem)] flex flex-col justify-center items-center overflow-hidden border-b border-border px-5 sm:px-8 pt-10 pb-24"
    >
      {/* Subtle Masked Architectural Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgb(var(--foreground-rgb) / 0.14) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 72% 64% at 50% 45%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 64% at 50% 45%, #000 35%, transparent 100%)",
        }}
      />

      {/* Pointer-Following Subtle Radial Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Centered Editorial Content */}
      <div className="relative z-10 max-w-4xl w-full mx-auto flex flex-col items-center text-center gap-6 sm:gap-7">
        {/* Live Minimal Identity Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-1.5 rounded-full border border-border/80 bg-surface/75 backdrop-blur-md text-[11px] font-mono text-foreground-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          <span className="text-foreground font-medium">Raj Aryan</span>
          <span className="text-foreground-subtle" aria-hidden="true">
            ·
          </span>
          <span>SLIET Longowal &apos;26</span>
          <span className="hidden sm:inline text-foreground-subtle" aria-hidden="true">
            ·
          </span>
          <span className="hidden sm:inline tabular-nums text-foreground-subtle">
            {repoCount} Open-Source Builds
          </span>
        </motion.div>

        {/* Sleek Modern Architectural Display Title */}
        <h1 className="font-sans font-bold tracking-[-0.04em] text-foreground leading-[1.03] text-[clamp(2.15rem,5.5vw,4.65rem)]">
          <RevealLine immediate delay={0.05}>
            <span>Engineering </span>
            <span className="font-serif italic font-normal text-accent px-0.5">
              intelligent
            </span>
          </RevealLine>
          <RevealLine immediate delay={0.14}>
            <span>systems &amp; </span>
            <span className="font-serif italic font-normal text-foreground-muted">
              living 3D
            </span>
            <span> webs.</span>
          </RevealLine>
        </h1>

        {/* Crisp Manifesto */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base md:text-lg text-foreground-muted leading-relaxed max-w-xl mx-auto"
        >
          {profile.bio}
        </motion.p>

        {/* Centered Single-Row Magnetic Action Cluster */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-[13px] font-mono pt-1"
        >
          <Magnetic>
            <a
              href="#projects"
              data-cursor="EXPLORE"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-white font-semibold hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20"
            >
              <span>Explore Works</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </Magnetic>

          <Magnetic>
            <button
              type="button"
              onClick={handleCopy}
              data-cursor="COPY"
              title={profile.email}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-border bg-surface/80 hover:border-accent hover:text-accent text-foreground transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-accent-pine" />
                  <span className="text-accent-pine">Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-foreground-muted" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </Magnetic>

          <div className="flex items-center gap-2 pl-1">
            <Magnetic>
              <a
                href="/resume"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="PDF"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-foreground-muted hover:text-foreground hover:bg-surface transition-colors"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="GIT"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-foreground-muted hover:text-foreground hover:bg-surface transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="IN"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-foreground-muted hover:text-foreground hover:bg-surface transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </Magnetic>
          </div>
        </motion.div>

        {/* Centered Interactive Tech Stack Logos */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="w-full pt-3"
        >
          <HeroLanguageDock />
        </motion.div>
      </div>
    </section>
  );
}
