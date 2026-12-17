"use client";

import { useEffect, useState } from "react";

interface CodeToken {
  text: string;
  tone: string;
}

const STREAM_LINES: CodeToken[][] = [
  [
    { text: "import", tone: "text-accent" },
    { text: " { createStudio, Engine3D } ", tone: "text-foreground" },
    { text: "from", tone: "text-accent" },
    { text: ' "@raj/core"', tone: "text-foreground-muted" },
    { text: ";", tone: "text-foreground-subtle" },
  ],
  [
    { text: "const", tone: "text-accent" },
    { text: " engineer", tone: "text-foreground" },
    { text: " = ", tone: "text-foreground-muted" },
    { text: "createStudio", tone: "text-accent" },
    { text: "({ name: ", tone: "text-foreground-muted" },
    { text: '"Raj Aryan"', tone: "text-foreground" },
    { text: ", campus: ", tone: "text-foreground-muted" },
    { text: '"SLIET"', tone: "text-foreground" },
    { text: " });", tone: "text-foreground-muted" },
  ],
  [
    { text: "async function", tone: "text-accent" },
    { text: " runVisionPipeline", tone: "text-foreground" },
    { text: "(frame: Tensor) {", tone: "text-foreground-muted" },
  ],
  [
    { text: "  const", tone: "text-accent" },
    { text: " det = ", tone: "text-foreground-muted" },
    { text: "await", tone: "text-accent" },
    { text: " yolov8.infer(frame, { conf: ", tone: "text-foreground-muted" },
    { text: "0.92", tone: "text-foreground" },
    { text: ", ms: ", tone: "text-foreground-muted" },
    { text: "18", tone: "text-foreground" },
    { text: " });", tone: "text-foreground-muted" },
  ],
  [
    { text: "  return", tone: "text-accent" },
    { text: " det.filter((roi) => roi.active);", tone: "text-foreground-muted" },
  ],
  [{ text: "}", tone: "text-foreground-muted" }],
  [
    { text: "// Three.js WebGL Viewport & Telemetry", tone: "text-foreground-subtle" },
  ],
  [
    { text: "const", tone: "text-accent" },
    { text: " camera = ", tone: "text-foreground-muted" },
    { text: "new", tone: "text-accent" },
    { text: " Engine3D.Perspective(", tone: "text-foreground" },
    { text: "37", tone: "text-accent" },
    { text: ", aspect, ", tone: "text-foreground-muted" },
    { text: "0.1", tone: "text-foreground" },
    { text: ");", tone: "text-foreground-muted" },
  ],
  [
    { text: "engineer.deploy", tone: "text-foreground" },
    { text: "({ fps: ", tone: "text-foreground-muted" },
    { text: "60", tone: "text-accent" },
    { text: ", mode: ", tone: "text-foreground-muted" },
    { text: '"interactive"', tone: "text-foreground" },
    { text: " });", tone: "text-foreground-muted" },
  ],
];

const TOTAL_STREAM_CHARS = STREAM_LINES.reduce(
  (sum, line) => sum + line.reduce((lSum, tok) => lSum + tok.text.length, 0),
  0
);

/**
 * Clean dark editorial live-typing coding backdrop behind the Hero section.
 */
export default function HeroCodeBackdrop() {
  const [charCount, setCharCount] = useState(56);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setCharCount(TOTAL_STREAM_CHARS);
      return;
    }

    const timer = window.setInterval(() => {
      setCharCount((prev) => {
        if (prev >= TOTAL_STREAM_CHARS + 22) {
          return 16;
        }
        return prev + 1;
      });
    }, 52);

    return () => window.clearInterval(timer);
  }, []);

  let remaining = Math.min(charCount, TOTAL_STREAM_CHARS);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-[1] overflow-hidden opacity-[0.16] sm:opacity-[0.21]"
      style={{
        maskImage:
          "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.9) 78%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.9) 78%, transparent 100%)",
      }}
    >
      <div className="w-full h-full px-5 sm:px-10 py-6 grid grid-cols-1 md:grid-cols-12 gap-8 font-mono font-medium text-[10px] sm:text-xs leading-[1.65] sm:leading-[1.8]">
        {/* Left/Top Live-Typing Stream */}
        <div className="md:col-span-6 flex flex-col justify-between pb-16 space-y-6">
          <div className="space-y-1">
            <div className="text-[10px] uppercase tracking-[0.2em] text-accent mb-2">
              {`// live_kernel.ts · typing`}
            </div>
            {STREAM_LINES.map((line, lineIdx) => {
              if (remaining <= 0) return null;
              let showCaretOnThisLine = false;
              const renderedTokens = line.map((tok, tIdx) => {
                if (remaining <= 0) return null;
                const slice = tok.text.slice(0, remaining);
                remaining -= slice.length;
                if (remaining === 0 && charCount <= TOTAL_STREAM_CHARS + 10) {
                  showCaretOnThisLine = true;
                }
                return (
                  <span key={tIdx} className={tok.tone}>
                    {slice}
                  </span>
                );
              });

              return (
                <div key={lineIdx} className="whitespace-pre-wrap break-all">
                  <span className="text-foreground-subtle mr-3 select-none">
                    {String(lineIdx + 1).padStart(2, "0")}
                  </span>
                  {renderedTokens}
                  {showCaretOnThisLine && (
                    <span className="inline-block w-1.5 h-3.5 align-middle ml-0.5 bg-accent animate-pulse" />
                  )}
                </div>
              );
            })}
          </div>

          <pre className="whitespace-pre-wrap text-[10px] sm:text-[11px] leading-[1.7] text-foreground-muted">
            <span className="text-accent">export const</span>{" "}
            <span className="text-foreground">METRICS</span> = &#123;{" "}
            fps: <span className="text-accent">60</span>, repos:{" "}
            <span className="text-foreground">15+</span>, inference:{" "}
            <span className="text-accent-pine">&quot;&lt;30ms&quot;</span>{" "}
            &#125;;
          </pre>
        </div>

        {/* Right Static Complementary Systems Code */}
        <pre className="hidden md:block md:col-span-6 whitespace-pre-wrap text-[11.5px] leading-[1.75] text-right text-foreground-muted">
          <span className="text-foreground-subtle">{`# visionx_inference.py`}</span>
          {"\n"}
          <span className="text-accent">class</span>{" "}
          <span className="text-foreground">VisionEngine</span>:
          {"\n  "}
          <span className="text-accent">def</span>{" "}
          <span className="text-foreground">__init__</span>(self, weights=
          <span className="text-foreground">&quot;yolov8n.pt&quot;</span>):
          {"\n    "}self.device ={" "}
          <span className="text-foreground">&quot;mps&quot;</span>
          {"\n    "}self.fps_target ={" "}
          <span className="text-accent">60</span>
          {"\n\n  "}
          <span className="text-accent">def</span>{" "}
          <span className="text-foreground">track_roi</span>(self, stream):
          {"\n    "}
          <span className="text-accent">for</span> frame{" "}
          <span className="text-accent">in</span> stream:
          {"\n      "}yield frame.boxes(conf=
          <span className="text-accent">0.88</span>)
          {"\n\n"}
          <span className="text-foreground-subtle">{`/* embedded_pid.cpp */`}</span>
          {"\n"}
          <span className="text-accent">double</span>{" "}
          <span className="text-foreground">pidStep</span>(
          <span className="text-accent">double</span> err,{" "}
          <span className="text-accent">double</span> dt) &#123;
          {"\n  "}
          <span className="text-accent">return</span> kp * err + kd *
          (err / dt);
          {"\n"}&#125;
          {"\n\n"}
          <span className="text-accent-pine">$ vercel deploy --prod</span>
          {"\n"}
          <span className="text-foreground-muted">
            ✓ Ready · 0 warnings · Edge 11ms
          </span>
        </pre>
      </div>
    </div>
  );
}
