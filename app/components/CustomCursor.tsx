"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [burst, setBurst] = useState<{ id: number; x: number; y: number } | null>(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Layered liquid trail springs
  const orbX = useSpring(rawX, { stiffness: 260, damping: 24, mass: 0.45 });
  const orbY = useSpring(rawY, { stiffness: 260, damping: 24, mass: 0.45 });
  const echoX = useSpring(rawX, { stiffness: 150, damping: 22, mass: 0.65 });
  const echoY = useSpring(rawY, { stiffness: 150, damping: 22, mass: 0.65 });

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
        setCursorLabel(cursorNode.dataset.cursor || "VIEW");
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
      {/* Trailing Ghost Halo */}
      <motion.div
        style={{ x: echoX, y: echoY }}
        animate={{
          scale: hasLabel ? 0 : isInteractive ? 1.55 : isPressed ? 0.8 : 1,
          opacity: hasLabel ? 0 : isInteractive ? 0.35 : 0.22,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-accent/30 blur-[6px]"
      />

      {/* Inverted Difference Lens Ring / Pill */}
      <motion.div
        style={{ x: orbX, y: orbY }}
        animate={{
          width: hasLabel ? 96 : isInteractive ? 46 : 28,
          height: hasLabel ? 34 : isInteractive ? 46 : 28,
          scale: isPressed ? 0.82 : 1,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-colors duration-150 ${
          hasLabel
            ? "bg-accent text-white shadow-xl shadow-accent/35"
            : isInteractive
            ? "bg-white/95 mix-blend-difference"
            : "border-[1.5px] border-white/80 mix-blend-difference"
        }`}
      >
        {hasLabel && (
          <span className="text-[10px] font-mono font-bold tracking-wider uppercase inline-flex items-center gap-1">
            <span>{cursorLabel}</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        )}
      </motion.div>

      {/* Instant Center Focal Dot */}
      {!hasLabel && (
        <motion.div
          style={{ x: rawX, y: rawY }}
          animate={{
            scale: isPressed ? 0.6 : isInteractive ? 0 : 1,
          }}
          transition={{ duration: 0.12 }}
          className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white mix-blend-difference"
        />
      )}

      {/* Click Ripple */}
      <AnimatePresence>
        {burst && (
          <motion.div
            key={burst.id}
            initial={{ opacity: 0.75, scale: 0.25 }}
            animate={{ opacity: 0, scale: 2.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            style={{ left: burst.x, top: burst.y }}
            onAnimationComplete={() => setBurst(null)}
            className="fixed -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border border-accent"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
