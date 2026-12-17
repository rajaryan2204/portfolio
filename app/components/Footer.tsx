"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { ArrowUp, Copy, Check, Command } from "lucide-react";
import { useStudio } from "./StudioContext";
import { Magnetic } from "./MotionPrimitives";

export default function Footer() {
  const { setCommandOpen } = useStudio();
  const [copied, setCopied] = useState(false);
  const currentYear = new Date().getFullYear();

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
    <footer className="border-t border-border bg-surface-alt pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border">
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-accent font-semibold block">
              PORTFOLIO // 2026
            </span>
            <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {profile.displayName}{" "}
              <span className="font-serif italic font-normal text-foreground-muted">
                — SLIET Longowal
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Magnetic>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-surface hover:border-accent text-xs font-mono text-foreground transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-accent-pine" />
                    <span className="text-accent-pine">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-accent" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </Magnetic>

            <Magnetic>
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-surface hover:border-accent text-xs font-mono text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
              >
                <Command className="w-3.5 h-3.5 text-accent" />
                <span>⌘K</span>
              </button>
            </Magnetic>

            <Magnetic>
              <a
                href="#hero"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-surface hover:border-accent text-xs font-mono text-foreground-muted hover:text-foreground transition-colors"
              >
                <span>Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-foreground-subtle">
          <span>
            © {currentYear} {profile.displayName}. Engineered in India.
          </span>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-accent transition-colors"
            >
              Email
            </a>
            <a
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
