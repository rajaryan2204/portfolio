"use client";
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";
import Computer from "./Computer";

export default function Hero() {
  return (
    <section id="hero" className="intro">
      <div className="bound intro-grid">
        <div className="intro-copy">
          <div className="availability">
            <span /> Open to collaboration
          </div>
          <h1>
            Raj Aryan<span>.</span>
          </h1>
          <h2>
            Software Developer<span aria-hidden="true">_</span>
          </h2>
          <p>
            I build AI tools, full-stack apps and interactive 3D experiences. I
            study engineering at SLIET.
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
        <Computer />
      </div>
    </section>
  );
}
