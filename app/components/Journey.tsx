"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { profile } from "@/data/profile";
import { RevealLine } from "./MotionPrimitives";

export default function Journey() {
  const { journey } = profile;
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="journey"
      className="py-20 md:py-28 max-w-6xl mx-auto px-5 sm:px-8 border-b border-border"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-16 space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-accent font-semibold block">
            05 // TIMELINE
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-tight">
            <RevealLine>
              Evolution &amp;{" "}
              <span className="font-serif italic font-normal text-accent">
                milestones.
              </span>
            </RevealLine>
          </h2>
          <p className="text-xs font-mono text-foreground-subtle pt-1 leading-relaxed">
            From early automation scripts to SIH 2026 and 3D WebGL systems.
          </p>
        </div>

        {/* Scroll-Drawn Animated Spine Timeline */}
        <div ref={containerRef} className="lg:col-span-8 relative pl-8 sm:pl-10 space-y-10">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3 top-2 bottom-2 w-[2px] bg-border"
          />
          {/* Animated coral progress spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY }}
            className="absolute left-2.5 sm:left-3 top-2 bottom-2 w-[2px] bg-accent origin-top"
          />

          {journey.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="relative group"
            >
              {/* Animated node dot */}
              <span className="absolute -left-[27px] sm:-left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-background border-2 border-accent group-hover:scale-125 group-hover:bg-accent transition-all" />

              <div className="space-y-2 pb-2">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-2xl font-bold text-accent tabular-nums">
                    {item.year}
                  </span>
                  {item.tag && (
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-surface border border-border text-foreground-subtle">
                      {item.tag}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-foreground tracking-tight group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-foreground-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
