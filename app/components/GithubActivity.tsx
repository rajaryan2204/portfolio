"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Github, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { useStudio } from "./StudioContext";
import { CountUp, Magnetic, RevealLine, TiltCard } from "./MotionPrimitives";

export default function GithubActivity() {
  const { theme } = useStudio();
  const [repoCount, setRepoCount] = useState<number>(15);
  const [totalStars, setTotalStars] = useState<number>(45);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/github");
        if (res.ok) {
          const data = await res.json();
          if (data.repositories && Array.isArray(data.repositories)) {
            setRepoCount(data.repositories.length);
            const stars = data.repositories.reduce(
              (acc: number, r: { stargazers_count?: number }) =>
                acc + (r.stargazers_count || 0),
              0
            );
            if (stars > 0) setTotalStars(stars);
          }
        }
      } catch {
        // Fallback
      }
    }
    fetchStats();
  }, []);

  const chartColor = theme === "dark" ? "ff5226" : "e64820";

  return (
    <section
      id="github-activity"
      className="py-20 md:py-24 max-w-6xl mx-auto px-5 sm:px-8 border-b border-border"
    >
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-accent font-semibold block mb-2">
              06 // OPEN SOURCE PULSE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
              <RevealLine>
                GitHub{" "}
                <span className="font-serif italic font-normal text-accent">
                  activity.
                </span>
              </RevealLine>
            </h2>
          </div>

          <Magnetic>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border hover:border-accent text-foreground text-xs font-mono font-medium transition-colors self-start sm:self-auto"
            >
              <Github className="w-3.5 h-3.5" />
              <span>@rajaryan2204 ↗</span>
            </a>
          </Magnetic>
        </div>

        <TiltCard>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-border bg-surface overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono bg-surface-alt">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="font-medium text-foreground">
                  Continuous Commits &amp; Open-Source Activity
                </span>
              </div>
              <span className="text-foreground-subtle">2025 — 2026</span>
            </div>

            <div className="p-5 sm:p-6 space-y-3">
              <div className="overflow-x-auto pb-1">
                <div className="min-w-[650px] p-4 rounded-2xl bg-background border border-border flex items-center justify-center">
                  <Image
                    src={`https://ghchart.rshah.org/${chartColor}/${profile.username}`}
                    alt="Raj Aryan GitHub Contribution Chart"
                    width={820}
                    height={132}
                    unoptimized
                    className="w-full h-auto object-contain select-none block"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-foreground-subtle">
                <span>github.com/{profile.username}</span>
                <span>Synced via GitHub API</span>
              </div>
            </div>

            <dl className="grid grid-cols-2 sm:grid-cols-4 border-t border-border divide-y sm:divide-y-0 sm:divide-x divide-border text-xs font-mono bg-surface-alt">
              <div className="p-4 sm:p-5 space-y-1">
                <dt className="text-[10px] text-foreground-subtle uppercase tracking-wider">
                  Repositories
                </dt>
                <dd className="font-display text-2xl font-bold text-foreground">
                  <CountUp target={repoCount} suffix=" Repos" />
                </dd>
              </div>
              <div className="p-4 sm:p-5 space-y-1">
                <dt className="text-[10px] text-foreground-subtle uppercase tracking-wider">
                  Stars Earned
                </dt>
                <dd className="font-display text-2xl font-bold text-accent">
                  <CountUp target={totalStars} suffix=" ★" />
                </dd>
              </div>
              <div className="p-4 sm:p-5 space-y-1">
                <dt className="text-[10px] text-foreground-subtle uppercase tracking-wider">
                  Primary Stack
                </dt>
                <dd className="text-sm font-semibold text-foreground pt-1">
                  Python · Next.js
                </dd>
              </div>
              <div className="p-4 sm:p-5 space-y-1">
                <dt className="text-[10px] text-foreground-subtle uppercase tracking-wider">
                  Status
                </dt>
                <dd className="text-sm font-semibold text-accent-pine flex items-center gap-1.5 pt-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Active</span>
                </dd>
              </div>
            </dl>
          </motion.div>
        </TiltCard>
      </div>
    </section>
  );
}
