"use client";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
let audio: AudioContext | undefined;
let enabled = false;
const notes = {
  click: [470],
  orbit: [440, 660],
  win: [392, 494, 587, 784],
  typing: [196],
  launch: [330, 494, 660],
};
export function chime(name: keyof typeof notes) {
  const ctx = audio;
  if (!enabled || !ctx || ctx.state !== "running" || document.hidden) return;
  const length = name === "typing" ? 0.035 : name === "click" ? 0.065 : 0.21;
  notes[name].forEach((pitch, i) => {
    const osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      at = ctx.currentTime + i * 0.067;
    osc.type = name === "typing" ? "triangle" : "sine";
    osc.frequency.setValueAtTime(pitch, at);
    if (length < 0.1)
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.47, at + length);
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(0.048, at + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(at);
    osc.stop(at + length + 0.01);
    osc.onended = () => {
      gain.disconnect();
      osc.disconnect();
    };
  });
}
export default function Sound({ intro = false }: { intro?: boolean }) {
  const [on, setOn] = useState(false),
    [error, setError] = useState(false);
  useEffect(() => {
    function sync() {
      setOn(enabled);
    }
    function tap(e: MouseEvent) {
      if (
        !(e.target instanceof Element) ||
        !e.target.closest("a,button") ||
        e.target.closest(".sound,.sky,.telemetry,.game-grid")
      )
        return;
      chime("click");
    }
    sync();
    window.addEventListener("sound-change", sync);
    if (!intro) document.addEventListener("click", tap, true);
    return () => {
      window.removeEventListener("sound-change", sync);
      document.removeEventListener("click", tap, true);
    };
  }, [intro]);
  async function toggle() {
    try {
      if (enabled) {
        enabled = false;
        await audio?.suspend();
      } else {
        audio ??= new AudioContext();
        await audio.resume();
        enabled = true;
        chime("launch");
      }
      setError(false);
    } catch {
      enabled = false;
      setError(true);
    }
    window.dispatchEvent(new Event("sound-change"));
  }
  const label = error
    ? "Audio unavailable"
    : on
      ? "Mute sound"
      : "Enable sound";
  return (
    <button
      type="button"
      className="sound icon-control"
      aria-label={label}
      title={label}
      aria-pressed={on}
      onClick={toggle}
    >
      {on ? <Volume2 /> : <VolumeX />}
    </button>
  );
}
