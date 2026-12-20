"use client";
import { useEffect, useRef } from "react";
export default function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ring.current!,
      media = matchMedia(
        "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
      );
    let target: HTMLElement | null = null;
    function clear() {
      target?.style.removeProperty("translate");
      target = null;
      el.hidden = true;
    }
    function scroll() {
      if (target && !target.matches(":hover")) {
        target.style.removeProperty("translate");
        target = null;
        el.classList.remove("pull");
      }
    }
    function move(e: PointerEvent) {
      if (
        !media.matches ||
        e.pointerType !== "mouse" ||
        !(e.target instanceof Element) ||
        e.target.closest("textarea,input,dialog,.opening")
      ) {
        clear();
        return;
      }
      const next = e.target.closest<HTMLElement>(
        ".mast a,.mast button,.hero-actions a,.socials a,.switches button,.gallery-heading button,.gallery-actions a,.gallery-actions button,.replay,.telemetry button,.sky-tools button",
      );
      if (next !== target) clear();
      let x = e.clientX,
        y = e.clientY;
      target = next;
      if (target) {
        const r = target.getBoundingClientRect(),
          dx = x - r.left - r.width / 2,
          dy = y - r.top - r.height / 2;
        target.style.translate =
          Math.max(-5, Math.min(5, dx * 0.16)) +
          "px " +
          Math.max(-4, Math.min(4, dy * 0.16)) +
          "px";
        x -= dx * 0.21;
        y -= dy * 0.21;
      }
      el.hidden = false;
      el.classList.toggle("pull", !!target);
      el.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    }
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", clear);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("blur", clear);
    media.addEventListener("change", clear);
    return () => {
      clear();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", clear);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("blur", clear);
      media.removeEventListener("change", clear);
    };
  }, []);
  return <div hidden ref={ring} className="magnetic-ring" aria-hidden="true" />;
}
