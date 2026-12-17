"use client";

import { profile } from "@/data/profile";
import { GraduationCap, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { CountUp, RevealLine, TiltCard } from "./MotionPrimitives";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 max-w-6xl mx-auto px-5 sm:px-8 border-b border-border"
    >
      <div className="space-y-16">
        {/* Animated Metrics Band */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-border py-8">
          <div className="space-y-1">
            <span className="font-display text-4xl sm:text-5xl font-bold text-foreground">
              <CountUp target={15} suffix="+" />
            </span>
            <span className="text-xs font-mono text-foreground-subtle block uppercase tracking-wider">
              Public Repositories
            </span>
          </div>
          <div className="space-y-1">
            <span className="font-display text-4xl sm:text-5xl font-bold text-accent">
              <CountUp target={45} suffix="+" />
            </span>
            <span className="text-xs font-mono text-foreground-subtle block uppercase tracking-wider">
              GitHub Stars
            </span>
          </div>
          <div className="space-y-1">
            <span className="font-display text-4xl sm:text-5xl font-bold text-foreground">
              <CountUp target={8} />
            </span>
            <span className="text-xs font-mono text-foreground-subtle block uppercase tracking-wider">
              Flagship Systems
            </span>
          </div>
          <div className="space-y-1">
            <span className="font-display text-4xl sm:text-5xl font-bold text-accent-pine">
              <CountUp target={30} prefix="<" suffix="ms" />
            </span>
            <span className="text-xs font-mono text-foreground-subtle block uppercase tracking-wider">
              YOLOv8 Inference
            </span>
          </div>
        </div>

        {/* Narrative + 3D Tilt Education Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-accent font-semibold block">
              02 // ABOUT &amp; STUDIES
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.05]">
              <RevealLine>
                Circuits, code &amp;{" "}
                <span className="font-serif italic font-normal text-accent">
                  curiosity.
                </span>
              </RevealLine>
            </h2>
            <div className="space-y-4 pt-2">
              {profile.aboutText.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="text-sm sm:text-base text-foreground-muted leading-relaxed"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {profile.education.map((edu, idx) => (
              <TiltCard key={idx} cursorLabel="SLIET">
                <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 space-y-5 shadow-lg">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-border pb-4">
                    <div className="flex items-center gap-2.5">
                      <GraduationCap className="w-5 h-5 text-accent shrink-0" />
                      <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">
                        {edu.degree} — {edu.field}
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-accent font-semibold">
                      {edu.period}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-sm font-semibold text-foreground">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-foreground-muted leading-relaxed">
                      {edu.details}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border space-y-2.5">
                    <span className="text-[11px] font-mono text-foreground-subtle uppercase tracking-wider flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-accent" />
                      <span>Coursework &amp; Lab Focus</span>
                    </span>
                    <div className="flex-balance gap-2">
                      {edu.coursework.map((course, cIdx) => (
                        <motion.span
                          key={cIdx}
                          whileHover={{ scale: 1.05, y: -2 }}
                          className="text-xs font-mono px-3 py-1 rounded-full bg-background border border-border text-foreground-muted hover:border-accent hover:text-accent transition-colors"
                        >
                          {course}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}

            <div className="space-y-3 pt-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-accent font-semibold block">
                Active Exploration Domains
              </span>
              <div className="flex-balance gap-2">
                {profile.interests.map((topic, idx) => (
                  <motion.span
                    key={idx}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-surface border border-border text-foreground hover:border-accent hover:text-accent transition-colors"
                  >
                    {topic}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
