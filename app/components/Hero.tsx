"use client";
import {
  ArrowDownRight,
  ArrowUpRight,
  RotateCcw,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
const HeroStudio3D = dynamic(() => import("./HeroStudio3D"), {
  ssr: false,
  loading: () => (
    <div className="stage" aria-hidden="true">
      <div className="viewport" />
      <div className="deck">
        <div style={{ height: 81 }} />
      </div>
    </div>
  ),
});
const roles = [
  "Software Developer",
  "Full-stack Developer",
  "3D Web Developer",
];
function Typewriter() {
  const [text, setText] = useState(roles[0]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0,
      count = roles[0].length,
      back = true,
      timer: number;
    function tick() {
      if (document.documentElement.classList.contains("in-film")) {
        timer = window.setTimeout(tick, 4050);
        return;
      }
      count += back ? -1 : 1;
      setText(roles[index].slice(0, count));
      if (count === 0) {
        index = (index + 1) % roles.length;
        back = false;
      } else if (count === roles[index].length) back = true;
      timer = window.setTimeout(
        tick,
        back && count === roles[index].length ? 3000 : back ? 42 : 86,
      );
    }
    timer = window.setTimeout(tick, 3200);
    return () => clearTimeout(timer);
  }, []);
  return (
    <h2 aria-label="Software Developer">
      <span aria-hidden="true">&lt;/&gt; </span>
      {text}
      <span className="caret" aria-hidden="true">
        _
      </span>
    </h2>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="intro">
      <div className="bound intro-grid">
        <div className="intro-copy">
          <div className="availability">
            <span /> Open to collaboration
          </div>
          <h1>
            <strong>Raj</strong>{" "}
            <em>
              Aryan<span>.</span>
            </em>
          </h1>
          <Typewriter />
          <p>
            I build native Mac apps, AI tools and interactive websites. My latest project is PixelRush, a game launcher for Apple Silicon.
          </p>
          <div className="hero-actions">
            <a className="solid-link" href="#projects">
              View projects <ArrowDownRight size={19} />
            </a>
            <a className="sub-link" href="#contact">
              Get in touch <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="socials">
            <a href={profile.social.github} aria-label="GitHub">
              <Github />
            </a>
            <a href={profile.social.linkedin} aria-label="LinkedIn">
              <Linkedin />
            </a>
            <a href={"mailto:" + profile.email} aria-label="Email Raj">
              <Mail />
            </a>
            <span>
              <MapPin size={15} /> Longowal, India
            </span>
          </div>
        </div>
        <div className="orbit-wrap">
          <HeroStudio3D />
        </div>
        <button
          type="button"
          className="replay"
          onClick={() => window.dispatchEvent(new Event("raj-replay-intro"))}
        >
          <RotateCcw size={14} /> Replay intro
        </button>
      </div>
    </section>
  );
}
