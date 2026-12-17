"use client";

import { profile } from "@/data/profile";
import { Compass, BookOpen, Hammer, Cpu } from "lucide-react";
import { motion } from "framer-motion";

export default function Currently() {
  const { currently } = profile;

  const entries = [
    { num: "01", label: "Building", value: currently.building, icon: Hammer },
    { num: "02", label: "Learning", value: currently.learning, icon: Cpu },
    { num: "03", label: "Exploring", value: currently.exploring, icon: Compass },
    { num: "04", label: "Researching", value: currently.reading, icon: BookOpen },
  ];

  return (
    <section
      id="currently"
      className="border-b border-border bg-surface/35"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
          {entries.map((entry, idx) => {
            const Icon = entry.icon;
            return (
              <motion.div
                key={entry.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0 group hover:bg-surface/70 transition-colors space-y-3"
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-foreground-subtle group-hover:text-accent transition-colors">
                    {entry.num} {`// NOW`}
                  </span>
                  <Icon className="w-3.5 h-3.5 text-foreground-subtle group-hover:text-accent transition-colors" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <h3 className="font-display text-base font-bold text-foreground tracking-tight">
                    {entry.label}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed">
                  {entry.value}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
