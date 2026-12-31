"use client";
import { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import {
  SKILL_FLASHCARDS as cards,
  type SkillFlashcardData,
} from "./SkillFlashcardModal";
import { renderTechLogo } from "./TechLogos";
import { chime } from "./Sound";
const names = [
  "Python",
  "TypeScript",
  "JavaScript",
  "React",
  "Three.js",
  "Flutter",
  "C++",
  "FastAPI",
  "Docker", "Swift", "Kotlin",
];
const tau = Math.PI * 2;
export default function Universe({
  select,
}: {
  select: (card: SkillFlashcardData) => void;
}) {
  const [index, setIndex] = useState(0),
    [paused, setPaused] = useState(false),
    [nova, setNova] = useState(false);
  const scene = useRef<HTMLDivElement>(null),
    angle = useRef(0.22),
    drag = useRef<number | null>(null),
    taps = useRef<number[]>([]);
  const card = cards[index];
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const el = scene.current!;
    const nodes = Array.from(el.querySelectorAll<HTMLButtonElement>(".planet"));
    const canvas = el.querySelector("canvas")!,
      ctx = canvas.getContext("2d")!;
    let w = 0,
      h = 0,
      frame = 0,
      last = 0,
      visible = false,
      hover = false;
    const project = (a: number, outer: boolean) => {
      const r = outer ? 0.4 : 0.213;
      const x = r * Math.cos(a),
        z = r * Math.sin(a) * 0.57,
        y = r * Math.sin(a) * 0.82;
      const k = 1 / (1 - z * 0.52);
      return {
        x: w * (0.5 + (x + 0.12 * y) * k),
        y: h * (0.465 + (y - 0.16 * x) * k),
        k,
      };
    };
    function paint() {
      nodes.forEach((node, i) => {
        const outer = i >= 3;
        const a =
          angle.current * (outer ? 1 : -1.18) +
          (outer ? (i - 3) / (cards.length - 3) : i / 3) * tau;
        const p = project(a, outer);
        node.style.transform =
          "translate3d(" +
          p.x +
          "px," +
          p.y +
          "px,0) translate(-50%,-50%) scale(" +
          p.k +
          ")";
        node.style.zIndex = String(Math.round(p.k * 100));
      });
    }
    function draw() {
      w = el.clientWidth;
      h = el.clientHeight;
      const dpr = Math.min(devicePixelRatio, 1.5);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
      for (let i = 1; i <= 340; i++) {
        ctx.fillStyle = "rgba(224,235,255," + (0.15 + (i % 8) * 0.09) + ")";
        ctx.beginPath();
        ctx.arc(
          w * ((i * 0.618034) % 1),
          h * ((i * i * 0.42761) % 1),
          i % 17 === 0 ? 1.25 : 0.58,
          0,
          tau,
        );
        ctx.fill();
      }
      for (const outer of [true, false]) {
        ctx.beginPath();
        for (let i = 0; i <= 160; i++) {
          const p = project((i / 160) * tau, outer);
          ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = nova ? "#75faff80" : "#ffc59366";
        ctx.stroke();
        ctx.setLineDash([1, 6]);
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#ffeeda40";
        ctx.stroke();
        ctx.lineWidth = 1;
        ctx.setLineDash([]);
      }
      paint();
    }
    function tick(now: number) {
      frame = 0;
      if (
        !visible ||
        paused ||
        document.hidden ||
        hover ||
        !!el.querySelector(".planet:focus-visible") ||
        drag.current !== null
      )
        return;
      const dt = now - last;
      if (dt >= 31) {
        angle.current += Math.min(dt, 50) * 0.000125;
        last = now;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }
    function wake() {
      if (!frame) frame = requestAnimationFrame(tick);
    }
    function over(e: PointerEvent) {
      hover =
        e.pointerType === "mouse" &&
        (e.target as Element).closest("button") !== null;
      if (!hover) wake();
    }
    function leave() {
      hover = false;
      wake();
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    io.observe(el);
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    el.addEventListener("focusout", wake);
    el.addEventListener("pointerover", over);
    el.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", wake);
    el.onpointerdown = (e) => {
      if (!e.isPrimary || (e.target as Element).closest("button")) return;
      drag.current = e.clientX;
      el.setPointerCapture(e.pointerId);
    };
    el.onpointermove = (e) => {
      if (drag.current === null || !e.isPrimary) return;
      angle.current += ((e.clientX - drag.current) * 4) / w;
      drag.current = e.clientX;
      paint();
    };
    el.onlostpointercapture = () => {
      drag.current = null;
      wake();
    };
    draw();
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("focusout", wake);
      el.removeEventListener("pointerover", over);
      el.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", wake);
      el.onpointerdown = el.onpointermove = el.onlostpointercapture = null;
      drag.current = null;
    };
  }, [paused, nova]);
  function choose(i: number) {
    setIndex((i + cards.length) % cards.length);
    chime("orbit");
  }
  function ignite() {
    const now = performance.now();
    taps.current = [...taps.current.filter((t) => now - t < 1700), now];
    if (taps.current.length === 3) {
      taps.current = [];
      setNova(!nova);
      chime("win");
    } else chime("orbit");
  }
  return (
    <div className={"universe" + (nova ? " nova" : "")}>
      <div
        ref={scene}
        className="sky"
        role="group"
        aria-label="Skill orbits"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            const i =
              (index + (e.key === "ArrowRight" ? 1 : -1) + cards.length) %
              cards.length;
            choose(i);
            scene.current
              ?.querySelectorAll<HTMLButtonElement>(".planet")
              [i].focus();
          }
        }}
      >
        <canvas aria-hidden="true" />
        <button
          className="star"
          onClick={ignite}
          aria-label="Central star"
          aria-pressed={nova}
          title="Three taps to change the star"
        />
        {cards.map((item, i) => (
          <button
            key={item.id}
            className="planet"
            aria-label={names[i]}
            aria-pressed={i === index}
            onClick={() => choose(i)}
          >
            {renderTechLogo(item.id, 26)}
            <span>{names[i]}</span>
          </button>
        ))}
        <div className="sky-tools">
          <span>
            {nova ? "Supernova · try orbit in Terminal" : "Drag to orbit"}
          </span>
          <button
            aria-label={paused ? "Play orbits" : "Pause orbits"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </div>
      <div className="telemetry">
        <div>
          <button aria-label="Previous skill" onClick={() => choose(index - 1)}>
            <ArrowLeft size={17} />
          </button>
          <small>
            {String(index + 1).padStart(2, "0")} / {cards.length}
          </small>
          <button aria-label="Next skill" onClick={() => choose(index + 1)}>
            <ArrowRight size={17} />
          </button>
        </div>
        <h3 aria-live="polite">{card.title}</h3>
        <p>{card.category}</p>
        <small>Used in</small>
        <p>{card.projects.join(" · ")}</p>
        <button className="read-card" onClick={() => select(card)}>
          Open flashcard <ArrowUpRight size={17} />
        </button>
      </div>
    </div>
  );
}
