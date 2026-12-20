"use client";
import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import DialogModal from "./DialogModal";
import { chime } from "./Sound";
const sequence =
  "ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a".split(
    " ",
  );
export default function OrbitGame() {
  const [open, setOpen] = useState(false),
    [hits, setHits] = useState(0),
    [spot, setSpot] = useState(4),
    [time, setTime] = useState(0);
  const [deadline, setDeadline] = useState(0);
  const playing = deadline > 0 && hits < 8 && time > 0;
  useEffect(() => {
    let n = 0;
    function unlock() {
      setOpen(true);
      setHits(0);
      setDeadline(0);
      chime("win");
    }
    function detect(e: KeyboardEvent) {
      if (
        e.repeat ||
        e.metaKey ||
        e.ctrlKey ||
        document.querySelector(".opening,dialog[open]") ||
        (e.target as HTMLElement)?.closest?.(
          "input,textarea,select,[contenteditable]",
        )
      )
        return;
      n = e.key === sequence[n] ? n + 1 : e.key === sequence[0] ? 1 : 0;
      if (n === sequence.length) {
        n = 0;
        unlock();
      }
    }
    window.addEventListener("keydown", detect);
    window.addEventListener("raj-orbit", unlock);
    return () => {
      window.removeEventListener("keydown", detect);
      window.removeEventListener("raj-orbit", unlock);
    };
  }, []);
  useEffect(() => {
    if (!open || !playing) return;
    const timer = setInterval(
      () =>
        setTime(Math.max(0, Math.ceil((deadline - performance.now()) / 1000))),
      120,
    );
    return () => clearInterval(timer);
  }, [playing, deadline, open]);
  function hit(i: number) {
    if (i !== spot || performance.now() >= deadline) return;
    chime(hits === 7 ? "win" : "orbit");
    setHits(hits + 1);
    setSpot((i + 1 + Math.floor(Math.random() * 8)) % 9);
  }
  return (
    <DialogModal
      isOpen={open}
      onClose={() => setOpen(false)}
      labelledBy="orbit-title"
    >
      {open && (
        <div className="orbit-game">
          <small>SECRET ARCADE / 01</small>
          <h2 id="orbit-title">Star catch</h2>
          <p role="status">
            {playing
              ? hits + " / 8 stars · " + time + "s"
              : hits === 8
                ? "All eight stars caught!"
                : deadline
                  ? "Time’s up. You caught " + hits + " of 8."
                  : "Catch eight stars in 15 seconds. Tap the glowing tile or use keys 1–9."}
          </p>
          {playing ? (
            <div
              className="game-grid"
              onKeyDown={(e) => {
                if (/^[1-9]$/.test(e.key) && !e.repeat) hit(Number(e.key) - 1);
              }}
            >
              {Array.from({ length: 9 }, (_, i) => (
                <button
                  key={i}
                  autoFocus={i === 0}
                  aria-label={i === spot ? "Catch star" : "Tile " + (i + 1)}
                  onClick={() => hit(i)}
                >
                  {i === spot ? <Sparkles /> : i + 1}
                </button>
              ))}
            </div>
          ) : (
            <button
              className="read-card"
              onClick={() => {
                setHits(0);
                setTime(15);
                setDeadline(performance.now() + 15000);
              }}
            >
              {deadline ? "Play again" : "Start game"}
            </button>
          )}
        </div>
      )}
    </DialogModal>
  );
}
