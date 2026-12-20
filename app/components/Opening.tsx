"use client";
import Sound from "./Sound";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FastForward } from "lucide-react";
const Film = dynamic(() => import("./CinematicIntro3D"), { ssr: false });

export default function Opening() {
  const [open, setOpen] = useState(true);
  const finish = useCallback(() => setOpen(false), []);
  const cover = useRef<HTMLDivElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (location.hash || scrollY > 10 || media.matches) finish();
    function replay() {
      window.scrollTo({ top: 0, behavior: "instant" });
      setOpen(true);
    }
    window.addEventListener("raj-replay-intro", replay);
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(".intro-copy", {
        yPercent: -15,
        opacity: 0.18,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom 15%",
          scrub: 0.5,
        },
      });
      gsap.to(".orbit-wrap", {
        yPercent: 10,
        rotation: 3,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      ScrollTrigger.create({
        trigger: "#hero",
        start: "top top",
        end: "bottom 10%",
        onUpdate: ({ progress }) => {
          document.documentElement.style.setProperty(
            "--camera-travel",
            String(progress),
          );
        },
      });
      gsap.from(".gallery-heading", {
        y: 35,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gallery-heading",
          start: "top 95%",
          once: true,
        },
      });
      gsap.to(".page-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: true },
      });
    });
    return () => {
      mm.revert();
      document.documentElement.style.removeProperty("--camera-travel");
      window.removeEventListener("raj-replay-intro", replay);
    };
  }, [finish]);
  useEffect(() => {
    if (!open || !cover.current) return;
    const root = document.getElementById("portfolio-page")!;
    const previous = document.activeElement;
    const trigger = skip.current;
    root.setAttribute("inert", "");
    document.documentElement.classList.add("in-film");
    skip.current?.focus({ preventScroll: true });
    const cancel = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", cancel);
    // Background Safari tabs may suspend RAF while the fallback timer advances.
    // Dismiss a running intro on tab switch, keeping Replay available on return.
    const onHidden = () => {
      if (document.hidden) finish();
    };
    document.addEventListener("visibilitychange", onHidden);
    const timeout = setTimeout(finish, 10500);
    return () => {
      clearTimeout(timeout);
      document.removeEventListener("visibilitychange", onHidden);
      window.removeEventListener("keydown", cancel);
      document.documentElement.classList.remove("in-film");
      root.removeAttribute("inert");
      if (
        (!document.activeElement ||
          document.activeElement === document.body ||
          document.activeElement === trigger) &&
        previous instanceof HTMLElement
      )
        previous.focus({ preventScroll: true });
    };
  }, [open, finish]);
  if (!open) return null;
  return (
    <div
      ref={cover}
      role="dialog"
      aria-label="Raj Aryan studio introduction"
      aria-modal="true"
      className="opening"
    >
      <div className="loading-mark">
        RA<span>.</span>
      </div>
      <Film finish={finish} />
      <div className="film-info" aria-hidden="true">
        <b>
          RA<span>.</span>
        </b>
        <span>RAJ ARYAN &nbsp; / &nbsp; PORTFOLIO</span>
      </div>
      <div className="film-index" aria-hidden="true">
        <i /> <span id="shot-label">01 &nbsp; / &nbsp; ASSEMBLE</span>
      </div>
      <Sound intro />
      <button ref={skip} onClick={finish}>
        Skip intro <FastForward size={15} />
      </button>
      <div className="film-progress" />
    </div>
  );
}
