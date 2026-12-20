"use client";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectEntry } from "@/data/projects";
const shots = ["interview", "techfest", "arogya"];
const summaries = [
  "Practice a technical interview by voice or text. Review your answers and retry feedback without repeating the interview.",
  "Explore a festival through a 3D globe. Scroll from the Earth to the Moon and open events along the way.",
  "Patients can describe symptoms by voice or touch in 13 Indian languages. The app organizes their answers for a clinician.",
];
export default function Gallery({
  projects,
  onSelect,
}: {
  projects: ProjectEntry[];
  onSelect: (p: ProjectEntry) => void;
}) {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  const root = useRef<HTMLDivElement>(null),
    slide = useRef<HTMLDivElement>(null);
  const scroll = useRef<ScrollTrigger | null>(null);
  const touch = useRef({ x: 0, y: 0 }),
    direction = useRef(1);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 940px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
      () => {
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top 84px",
          end: () => "+=" + window.innerHeight * 1.45,
          invalidateOnRefresh: true,
          onUpdate: ({ progress, direction: d }) => {
            direction.current = d;
            setIndex(Math.round(progress * (projects.length - 1)));
          },
        });
        scroll.current = st;
        return () => {
          scroll.current = null;
        };
      },
    );
    return () => mm.revert();
  }, [projects.length]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".shot", {
        xPercent: direction.current * 12,
        rotationY: direction.current * 12,
        scale: 0.92,
        opacity: 0,
        duration: 0.69,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
      gsap.from(".caption > *", {
        y: 18,
        opacity: 0,
        duration: 0.46,
        stagger: 0.045,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, slide);
    return () => ctx.revert();
  }, [index]);
  function go(to: number) {
    const next = (to + projects.length) % projects.length;
    direction.current = next < index ? -1 : 1;
    const st = scroll.current;
    if (st)
      window.scrollTo({
        top: st.start + ((st.end - st.start) * next) / (projects.length - 1),
        behavior: "instant",
      });
    setIndex(next);
  }
  return (
    <div ref={root} className="gallery-scroll">
      <div
        className="gallery-pin"
        role="region"
        aria-label="Featured projects"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(index + 1);
          if (e.key === "ArrowLeft") go(index - 1);
        }}
      >
        <div className="gallery-heading">
          <h2>
            Selected <em>work.</em>
          </h2>
          <div>
            <button aria-label="Previous project" onClick={() => go(index - 1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next project" onClick={() => go(index + 1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
        <div
          className="gallery-frame"
          ref={slide}
          onTouchStart={(e) => {
            touch.current = {
              x: e.touches[0].clientX,
              y: e.touches[0].clientY,
            };
          }}
          onTouchEnd={(e) => {
            const dx = touch.current.x - e.changedTouches[0].clientX;
            if (
              Math.abs(dx) >
              Math.max(
                55,
                Math.abs(touch.current.y - e.changedTouches[0].clientY),
              )
            )
              go(index + Math.sign(dx));
          }}
        >
          <button
            className={"shot " + shots[index]}
            onClick={() => onSelect(project)}
            aria-label={"Read about " + project.title}
            onPointerMove={(e) => {
              if (
                e.pointerType !== "mouse" ||
                matchMedia("(prefers-reduced-motion: reduce)").matches
              )
                return;
              const el = e.currentTarget,
                r = el.getBoundingClientRect();
              el.style.setProperty(
                "--ry",
                ((e.clientX - r.left) / r.width - 0.5) * 15 + "deg",
              );
              el.style.setProperty(
                "--rx",
                (0.5 - (e.clientY - r.top) / r.height) * 13 + "deg",
              );
            }}
            onPointerLeave={(e) => {
              e.currentTarget.style.removeProperty("--rx");
              e.currentTarget.style.removeProperty("--ry");
            }}
          >
            <Image
              src={"/work/" + shots[index] + ".jpg"}
              width={1320}
              height={855}
              unoptimized
              alt=""
            />
          </button>
          <div className="caption">
            <small>
              0{index + 1} / 0{projects.length} &nbsp; · &nbsp; {project.role}
            </small>
            <h3 aria-live="polite">{project.title}</h3>
            <p>{summaries[index]}</p>
            <div className="technology">
              {project.stack.split(" · ").map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="gallery-actions">
              <button onClick={() => onSelect(project)}>
                Case study <ArrowUpRight size={16} />
              </button>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live demo <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="gallery-tabs">
          {projects.map((p, i) => (
            <button key={p.id} onClick={() => go(i)} aria-pressed={index === i}>
              0{i + 1} <span>{p.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
