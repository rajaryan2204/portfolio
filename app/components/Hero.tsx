"use client";

import { useState, useEffect } from "react";
import { ArrowDown, ArrowUpRight, Copy, Check } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { profile } from "@/data/profile";
import HeroStudio3D from "./HeroStudio3D";
import { Magnetic, RevealLine } from "./MotionPrimitives";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [repoCount, setRepoCount] = useState(15);

  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${mouseX}px ${mouseY}px, rgb(var(--accent-rgb) / 0.075), transparent 65%)`;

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
      className="relative min-h-[calc(100dvh-4rem)] flex items-center overflow-hidden border-b border-border px-5 sm:px-8 pt-5 sm:pt-8 pb-24"
    >
      {/* Subtle Masked Architectural Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgb(var(--foreground-rgb) / 0.14) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 45%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 45%, #000 35%, transparent 100%)",
        }}
      />

      {/* Pointer-Following Subtle Radial Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
          {/* Left: Clean Editorial Typography & Actions (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-surface/75 text-[11px] font-mono text-foreground-muted"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="text-foreground font-medium">Raj Aryan</span>
              <span className="text-foreground-subtle" aria-hidden="true">
                ·
              </span>
              <span>SLIET &apos;26</span>
              <span className="text-foreground-subtle" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums text-foreground-subtle">
                {repoCount} Repos
              </span>
            </motion.div>

            <h1 className="font-sans font-bold tracking-[-0.04em] text-foreground leading-[1.06] text-[clamp(1.9rem,3.4vw,3.1rem)]">
              <RevealLine immediate delay={0.05}>
                <span>Engineering</span>
              </RevealLine>
              <RevealLine immediate delay={0.14}>
                <span className="font-serif italic font-normal text-accent">
                  computer vision,
                </span>
              </RevealLine>
              <RevealLine immediate delay={0.22}>
                <span className="font-serif italic font-normal text-foreground-muted">
                  3D web
                </span>{" "}
                <span>&amp; apps.</span>
              </RevealLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base text-foreground-muted leading-relaxed max-w-md"
            >
              Instrumentation &amp; Control student at SLIET crafting YOLOv8 vision
              tools, Indic voice AI, Flutter apps, and Three.js experiences.
            </motion.p>

            {/* Primary Magnetic Controls */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 text-xs sm:text-[13px] font-mono pt-1"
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
                      <span className="text-accent-pine">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-foreground-muted" />
                      <span>Email</span>
                    </>
                  )}
                </button>
              </Magnetic>

              <Magnetic>
                <a
                  href="/resume"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="PDF"
                  className="inline-flex items-center gap-1 px-2.5 py-2 text-foreground-muted hover:text-foreground transition-colors"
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
                  className="inline-flex items-center gap-1 px-2.5 py-2 text-foreground-muted hover:text-foreground transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Right: Blender-Crafted Interactive 3D Workstation Diorama (7 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative"
          >
            <HeroStudio3D />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
