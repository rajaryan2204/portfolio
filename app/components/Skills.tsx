"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { Code2, Globe, Cpu, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import Universe from "./Universe";
import { RevealLine } from "./MotionPrimitives";
import SkillFlashcardModal, {
  SkillFlashcardData,
  findFlashcardForSkill,
} from "./SkillFlashcardModal";

export default function Skills() {
  const { skills } = profile;

  const [activeCard, setActiveCard] = useState<SkillFlashcardData | null>(null);

  const skillGroups = [
    {
      index: "01",
      category: "Languages",
      icon: Code2,
      items: skills.languages,
    },
    { index: "02", category: "Web & 3D", icon: Globe, items: skills.web },
    {
      index: "03",
      category: "Control, Vision & Mobile",
      icon: Cpu,
      items: skills.engineeringAndEmbedded,
    },
    {
      index: "04",
      category: "Databases & Tooling",
      icon: Wrench,
      items: skills.tools,
    },
  ];

  const openSkillCard = (skillLabel: string) => {
    setActiveCard(findFlashcardForSkill(skillLabel));
  };

  return (
    <section
      id="skills"
      className="py-16 md:py-28 border-b border-border overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-accent font-semibold block mb-2">
              03 // STACK &amp; CAPABILITIES
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
              <RevealLine>
                Skills{" "}
                <span className="font-serif italic font-normal text-accent">
                  universe.
                </span>
              </RevealLine>
            </h2>
          </div>
        </div>
        <Universe select={setActiveCard} />
      </div>
      {/* Interactive Categorized Matrix */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 divide-y divide-border border-b border-border">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <motion.div
              key={group.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-start group"
            >
              <div className="md:col-span-4 flex items-center gap-3">
                <span className="text-xs font-mono text-foreground-subtle group-hover:text-accent transition-colors">
                  {group.index}
                </span>
                <Icon className="w-4 h-4 text-accent shrink-0" />
                <h3 className="font-display text-lg font-bold text-foreground">
                  {group.category}
                </h3>
              </div>

              <div className="md:col-span-8 flex-balance gap-2">
                {group.items.map((item, idx) => (
                  <motion.button
                    key={idx}
                    type="button"
                    onClick={() => openSkillCard(item)}
                    data-cursor="CARD"
                    initial={{ opacity: 0, scale: 0.92, y: 6 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    whileHover={{ scale: 1.07, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 20,
                      delay: idx * 0.02,
                    }}
                    className="text-xs font-mono px-3.5 py-2 rounded-full bg-surface border border-border text-foreground hover:border-accent hover:text-accent transition-colors cursor-pointer"
                  >
                    {item}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      <SkillFlashcardModal
        activeCard={activeCard}
        onClose={() => setActiveCard(null)}
        onSelectCard={setActiveCard}
      />
    </section>
  );
}
