"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight, Copy, Check } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { profile } from "@/data/profile";
import HeroStudio3D from "./HeroStudio3D";
import HeroCodeBackdrop from "./HeroCodeBackdrop";
import { Magnetic, RevealLine } from "./MotionPrimitives";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${mouseX}px ${mouseY}px, rgb(var(--accent-rgb) / 0.075), transparent 65%)`;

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
      className="relative min-h-[calc(100dvh-4rem)] flex items-center overflow-hidden border-b border-border px-4 sm:px-8 pt-4 sm:pt-8 pb-24"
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

      {/* Seamless Studio Atmosphere (no harsh ball circles) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(125deg, rgb(var(--accent-rgb) / 0.055) 0%, transparent 55%, rgb(var(--foreground-rgb) / 0.025) 100%)",
        }}
      />

      {/* Pointer-Following Subtle Radial Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Live-Typing Coding Backdrop (above soft blobs, below hero text & 3D scene) */}
      <HeroCodeBackdrop />

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
          {/* Left: Clean Editorial Typography & Actions (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-surface/75 text-[11px] font-mono text-foreground-muted"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="text-foreground font-medium">Raj Aryan</span>
            </motion.div>

            <h1 className="font-display font-bold tracking-[-0.04em] text-foreground leading-[1.02] text-[clamp(2.35rem,5.2vw,4.5rem)]">
              <RevealLine immediate delay={0.05}>
                <span className="inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap">
                  <span>Developer</span>
                  <span className="inline-flex items-center text-accent translate-y-[0.03em]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 56 38"
                      fill="none"
                      className="w-[0.88em] h-[0.6em] overflow-visible"
                    >
                      <path
                        d="M15 9L5 19L15 29"
                        stroke="currentColor"
                        strokeWidth="5.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M32.5 5L23.5 33"
                        stroke="currentColor"
                        strokeWidth="5.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M41 9L51 19L41 29"
                        stroke="currentColor"
                        strokeWidth="5.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="sr-only">&lt;/&gt;</span>
                  </span>
                </span>
              </RevealLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-foreground-muted leading-relaxed max-w-md"
            >
              Student at Sant Longowal Institute of Engineering and Technology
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
