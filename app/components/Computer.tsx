"use client";
import { useEffect, useState, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  MoveHorizontal,
} from "lucide-react";
import type { mount } from "./workstation";

export default function Computer() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const model = useRef<ReturnType<typeof mount>>();
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState(0);
  useEffect(() => {
    let active = true;
    const element = canvas.current!;
    function lost() {
      setReady(false);
    }
    element.addEventListener("webglcontextlost", lost);
    import("./workstation")
      .then(({ mount }) => {
        if (
          active &&
          element.getContext("webgl2", {
            alpha: true,
            antialias: true,
            preserveDrawingBuffer: true,
          })
        )
          model.current = mount(element, () => setReady(true));
      })
      .catch(lost);
    return () => {
      active = false;
      element.removeEventListener("webglcontextlost", lost);
      model.current?.destroy();
    };
  }, []);
  function change(step: number) {
    const next = (mode + step + 3) % 3;
    setMode(next);
    model.current?.setMode(next);
  }
  return (
    <div className="computer">
      <div className="machine">
        <canvas
          className={ready ? "live" : ""}
          ref={canvas}
          tabIndex={ready ? 0 : -1}
          role="img"
          aria-label="Retro workstation with pixel art. Drag or use arrow keys to rotate. Home resets the view."
          onKeyDown={(e) => {
            if (["ArrowLeft", "ArrowRight", "Home"].includes(e.key)) {
              e.preventDefault();
              model.current?.turn(
                e.key === "Home" ? 0 : e.key === "ArrowLeft" ? -0.27 : 0.27,
              );
            }
          }}
        />
      </div>
      {ready && (
        <div className="machine-controls">
          <button aria-label="Previous screen" onClick={() => change(-1)}>
            <ChevronLeft />
          </button>
          <span aria-live="polite">
            <MoveHorizontal size={16} /> Drag to rotate{" "}
            <span className="sr-only">
              {["Hello world", "Made with love", "Let's build"][mode]}
            </span>
          </span>
          <button aria-label="Next screen" onClick={() => change(1)}>
            <ChevronRight />
          </button>
          <button
            aria-label="Reset view"
            onClick={() => {
              setMode(0);
              model.current?.setMode(0);
            }}
          >
            <RotateCcw />
          </button>
        </div>
      )}
    </div>
  );
}
