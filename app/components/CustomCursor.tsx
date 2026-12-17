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
      {/* Trailing Rotating Code-Bracket Targeting Reticle */}
      {!hasLabel && (
        <motion.div
          style={{ x: trailX, y: trailY }}
          animate={{
            scale: isInteractive ? 1.35 : isPressed ? 0.78 : 1,
            rotate: isInteractive ? 45 : 0,
            opacity: isInteractive ? 0.9 : 0.55,
          }}
          transition={{ type: "spring", stiffness: 240, damping: 22 }}
          className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center"
        >
          <span className="absolute inset-0 rounded-lg border border-dashed border-accent/60" />
          <span className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-accent" />
          <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-foreground/80" />
        </motion.div>
      )}

      {/* Primary Precision Vector Pointer / Terminal Execution Badge */}
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        animate={{
          scale: isPressed ? 0.86 : 1,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 26 }}
        className="fixed top-0 left-0"
      >
        {hasLabel ? (
          <div className="-translate-x-2 -translate-y-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-accent/75 bg-[#07080A]/95 text-[#F4F1EA] font-mono text-[11px] font-semibold tracking-wide shadow-lg shadow-black/40 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-foreground-muted">exec</span>
            <span className="text-foreground-subtle">.</span>
            <span className="text-foreground">{cursorLabel?.toLowerCase()}</span>
            <span className="text-accent">()</span>
          </div>
        ) : (
          <div className="-translate-x-0.5 -translate-y-0.5 relative flex items-center">
            <svg
              width="20"
              height="22"
              viewBox="0 0 20 22"
              fill="none"
              className="drop-shadow-[0_2px_8px_rgba(255,82,38,0.45)]"
            >
              <path
                d="M2.2 1.8L17.5 10.6L10.3 12.6L7.2 19.6L2.2 1.8Z"
                fill={isInteractive ? "#FF5226" : "#F4F1EA"}
                stroke="#FF5226"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            {isInteractive && (
              <span className="ml-0.5 px-1.5 py-0.5 rounded bg-[#07080A]/90 border border-accent/65 font-mono text-[9px] font-bold text-accent leading-none">
                run
              </span>
            )}
          </div>
        )}
      </motion.div>

      {/* Click Code-Pulse Shockwave */}
      <AnimatePresence>
        {burst && (
          <motion.div
            key={burst.id}
            initial={{ opacity: 0.95, scale: 0.5 }}
            animate={{ opacity: 0, scale: 2.1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            style={{ left: burst.x, top: burst.y }}
            onAnimationComplete={() => setBurst(null)}
            className="fixed -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border-2 border-accent flex items-center justify-center font-mono text-[10px] font-bold text-accent"
          >
            ++
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
