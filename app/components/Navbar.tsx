"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Command, Sun, Moon, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useStudio } from "./StudioContext";
import CommandPalette from "./CommandPalette";
import { Magnetic } from "./MotionPrimitives";

const dockItems = [
  { id: "projects", label: "Works", href: "#projects" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "achievements", label: "Certs", href: "#achievements" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, toggleTheme, setCommandOpen } = useStudio();
  const [istTime, setIstTime] = useState("");
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("IST");
      }
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...dockItems.map((d) => d.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id === "hero" ? "" : entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="scroll-progress-bar h-[2px] w-full bg-accent fixed top-0 left-0 z-50 pointer-events-none"
      />

      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full border-b border-border/80 bg-background/80 backdrop-blur-md relative z-30"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="#hero"
            className="flex items-center gap-3 text-foreground hover:text-accent transition-colors whitespace-nowrap shrink-0 group"
            aria-label="Raj Aryan Home"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-accent group-hover:scale-125 transition-transform inline-block" />
            <span className="font-display font-bold tracking-tight text-base">
              RAJ ARYAN
            </span>
            <span className="hidden sm:inline text-xs font-mono text-foreground-subtle border-l border-border pl-3">
              PORTFOLIO // &apos;26
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {istTime && (
              <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-mono text-foreground-subtle tabular-nums whitespace-nowrap mr-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-pine animate-pulse" />
                <span>{istTime}</span>
              </span>
            )}

            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-surface hover:border-accent text-xs font-mono text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
                title="Open Quick Command Palette"
              >
                <Command className="w-3.5 h-3.5 text-accent" />
                <span>Menu</span>
                <kbd className="text-[10px] px-1.5 py-0.5 rounded-full bg-background border border-border text-foreground-subtle">
                  ⌘K
                </kbd>
              </button>
            </Magnetic>

            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={(e) => toggleTheme(e)}
                className="w-9 h-9 rounded-full border border-border bg-surface hover:border-accent text-foreground flex items-center justify-center transition-colors cursor-pointer"
                aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
                title={theme === "dark" ? "Light Mode" : "Dark Mode"}
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 text-accent" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href="/resume"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-foreground text-background text-xs font-mono font-semibold hover:bg-accent hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </Magnetic>
          </div>
        </div>
      </motion.header>

      {/* Floating Bottom Command Dock with Sliding Active Indicator */}
      <div className="fixed bottom-4 inset-x-0 z-40 flex justify-center px-3 pointer-events-none">
        <motion.nav
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Floating Command Dock"
          className="pointer-events-auto max-w-full"
        >
          <div className="px-1.5 sm:px-2 py-1.5 rounded-full border border-border bg-surface/90 backdrop-blur-xl shadow-[0_16px_44px_-8px_rgba(0,0,0,0.5)] flex items-center gap-0.5 sm:gap-1">
            {dockItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative px-2 sm:px-3.5 py-2 rounded-full text-[11px] sm:text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? "text-foreground font-semibold"
                      : "text-foreground-muted hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-dock-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-surface-subtle border border-border -z-10"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
            <div className="w-[1px] h-5 bg-border mx-0.5 sm:mx-1 shrink-0" />
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="px-2.5 sm:px-3.5 py-2 rounded-full bg-accent text-white text-[11px] sm:text-xs font-mono font-semibold hover:bg-accent-hover transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Open Command Palette"
            >
              <Command className="w-3.5 h-3.5 hidden sm:inline" />
              <span>⌘K</span>
            </button>
          </div>
        </motion.nav>
      </div>

      <CommandPalette />
    </>
  );
}
