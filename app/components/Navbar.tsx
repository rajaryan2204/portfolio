"use client";
import Sound from "./Sound";
import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X, Moon, Sun } from "lucide-react";
import Guide from "./Guide";
import { useStudio } from "./StudioContext";

const links = [
  ["hero", "Home"],
  ["projects", "Projects"],
  ["about", "About"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];
export default function Navbar() {
  const { theme, toggle } = useStudio();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const update = () => {
      const section = links
        .filter(
          ([id]) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) < 160,
        )
        .pop();
      setActive(section?.[0] ?? "hero");
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("nav-toggle")?.focus();
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    if (open) window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <header className="mast">
      <div className="page-progress" />
      <div className="bound mast-row">
        <a
          href="#hero"
          onClick={() => setOpen(false)}
          aria-label="Raj Aryan home"
          className="monogram"
        >
          RA<span>.</span>
        </a>
        <nav
          id="navigation"
          aria-label="Main"
          className={open ? "expanded" : ""}
        >
          {links.map(([id, name]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="mast-actions">
          <Sound />
          <Guide closeMenu={() => setOpen(false)} />
          <button
            className="icon-control"
            aria-label={
              "Use " + (theme === "light" ? "dark" : "light") + " theme"
            }
            onClick={toggle}
          >
            {theme === "light" ? <Moon /> : <Sun />}
          </button>
          <a className="resume-btn" href="/resume">
            Résumé <ArrowUpRight size={17} />
          </a>
          <button
            id="nav-toggle"
            className="icon-control"
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
