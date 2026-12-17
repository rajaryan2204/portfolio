"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [burst, setBurst] = useState<{ id: number; x: number; y: number } | null>(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const smoothX = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.35 });
  const smoothY = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.35 });
  const trailX = useSpring(rawX, { stiffness: 170, damping: 22, mass: 0.55 });
  const trailY = useSpring(rawY, { stiffness: 170, damping: 22, mass: 0.55 });

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorNode = target?.closest<HTMLElement>("[data-cursor]");
      if (cursorNode) {
        setCursorLabel(cursorNode.dataset.cursor || "RUN");
      } else if (target?.closest("a, button, [role='button'], input, select, textarea")) {
        setCursorLabel("");
      } else {
        setCursorLabel(null);
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = (e: MouseEvent) => {
      setIsPressed(true);
      setBurst({ id: Date.now(), x: e.clientX, y: e.clientY });
    };
    const onUp = () => setIsPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [rawX, rawY]);

  if (!enabled || !visible) return null;

  const hasLabel = Boolean(cursorLabel && cursorLabel.length > 0);
  const isInteractive = cursorLabel !== null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9998] hidden lg:block">
      {/* Subtle Trailing Terminal Echo Brackets */}
      {!hasLabel && (
        <motion.div
          style={{ x: trailX, y: trailY }}
          animate={{
            scale: isInteractive ? 1.25 : isPressed ? 0.82 : 1,
            opacity: isInteractive ? 0.75 : 0.38,
          }}
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 font-mono text-xs text-accent select-none"
        >
          {isInteractive ? "{ }" : "< >"}
        </motion.div>
      )}

      {/* Primary Coding Pointer / Interactive IDE Badge */}
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        animate={{
          scale: isPressed ? 0.88 : 1,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 26 }}
        className="fixed top-0 left-0"
      >
        {hasLabel ? (
          <div className="-translate-x-2 -translate-y-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-accent/80 bg-[#0B0E14]/95 text-[#F4F1EA] font-mono text-[11px] font-semibold tracking-wide shadow-lg shadow-black/40 whitespace-nowrap">
            <span className="text-accent">$</span>
            <span>{cursorLabel?.toLowerCase()}()</span>
            <span className="inline-block w-1.5 h-3.5 bg-accent animate-pulse" />
          </div>
        ) : isInteractive ? (
          <div className="-translate-x-1.5 -translate-y-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded border border-accent/70 bg-[#0B0E14]/90 text-accent font-mono text-[10px] font-bold shadow-md">
            <span>&gt;_</span>
          </div>
        ) : (
          <div className="-translate-x-1/2 -translate-y-1/2 flex items-center gap-0.5 font-mono text-[13px] font-bold select-none">
            <span className="text-accent">&lt;</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white mix-blend-difference" />
            <span className="text-accent">/&gt;</span>
          </div>
        )}
      </motion.div>

      {/* Click Code-Burst Ripple */}
      <AnimatePresence>
        {burst && (
          <motion.div
            key={burst.id}
            initial={{ opacity: 0.9, scale: 0.6 }}
            animate={{ opacity: 0, scale: 1.85 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{ left: burst.x, top: burst.y }}
            onAnimationComplete={() => setBurst(null)}
            className="fixed -translate-x-1/2 -translate-y-1/2 font-mono text-xs font-bold text-accent"
          >
            &#123;&#125;
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
