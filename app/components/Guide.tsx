"use client";
import { useEffect, useState, useRef } from "react";
import { Sparkles, Terminal, ArrowUp, ArrowUpRight } from "lucide-react";
import { ask, command, type Answer } from "@/lib/guide";
import DialogModal from "./DialogModal";
import { useStudio } from "./StudioContext";
type Mode = "ask" | "terminal";
type Line = Answer & { query: string };
export default function Guide({ closeMenu }: { closeMenu: () => void }) {
  const [open, setOpen] = useState(false),
    [mode, setMode] = useState<Mode>("ask");
  const [history, setHistory] = useState<Record<Mode, Line[]>>({
    ask: [],
    terminal: [],
  });
  const input = useRef<HTMLInputElement>(null),
    log = useRef<HTMLDivElement>(null),
    cursor = useRef(0);
  const lines = history[mode],
    chat = mode === "ask";
  const { theme, toggle } = useStudio();
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k" &&
        !document.querySelector("dialog[open],.opening")
      ) {
        e.preventDefault();
        closeMenu();
        setMode("terminal");
        setOpen(true);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [closeMenu]);
  useEffect(() => {
    if (!open) return;
    cursor.current = lines.length;
    input.current?.focus({ preventScroll: true });
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [lines, open, mode]);
  function submit(value: string) {
    const query = value.trim();
    if (!query) return;
    if (input.current) input.current.value = "";
    const key = query.toLowerCase();
    if (!chat && key === "orbit") {
      setOpen(false);
      requestAnimationFrame(() => window.dispatchEvent(new Event("raj-orbit")));
      return;
    }
    if (!chat && key === "exit") {
      setOpen(false);
      return;
    }
    if (!chat && key === "clear") {
      setHistory({ ...history, terminal: [] });
      return;
    }
    let answer: Answer;
    if (chat) answer = ask(query, lines[lines.length - 1]?.project);
    else if (key === "theme") {
      toggle();
      answer = {
        text: theme === "dark" ? "Light theme enabled." : "Dark theme enabled.",
      };
    } else answer = command(query);
    setHistory({
      ...history,
      [mode]: [...lines.slice(-39), { query, ...answer }],
    });
  }
  return (
    <>
      <button
        className="ask-trigger"
        aria-label="Ask Raj"
        onClick={() => {
          closeMenu();
          setMode("ask");
          setOpen(true);
        }}
      >
        <Sparkles size={16} />
        <span>Ask Raj</span>
      </button>
      <DialogModal
        isOpen={open}
        onClose={() => setOpen(false)}
        labelledBy="guide-title"
      >
        {open && (
          <div className={"guide " + mode}>
            <h2 className="sr-only" id="guide-title">
              Raj Aryan portfolio assistant
            </h2>
            <div className="mode">
              <button aria-pressed={chat} onClick={() => setMode("ask")}>
                <Sparkles size={16} /> Ask Raj
              </button>
              <button aria-pressed={!chat} onClick={() => setMode("terminal")}>
                <Terminal size={16} /> Terminal
              </button>
            </div>
            <div role="log" ref={log} className="conversation">
              <h3>
                {chat ? "What would you like to know?" : "raj@portfolio ~ $"}
              </h3>
              <p>
                {chat
                  ? "Ask about Raj’s work, skills or education. Answers come from this portfolio and stay in your browser."
                  : "Type help for commands. Use ↑ and ↓ for history. Press Ctrl or ⌘ + K to reopen."}
              </p>
              {lines.map((line, i) => (
                <div className="exchange" key={i}>
                  <b>
                    {chat ? "" : "$ "}
                    {line.query}
                  </b>
                  <p>{line.text}</p>
                  {line.href && (
                    <a href={line.href} onClick={() => setOpen(false)}>
                      {line.label} <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              ))}
            </div>
            <div className="suggestions">
              {(chat
                ? ["What has Raj built?", "InterviewX AI", "Skills", "Contact"]
                : ["help", "projects", "resume", "theme", "clear"]
              ).map((t) => (
                <button key={t} onClick={() => submit(t)}>
                  {t}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit(input.current?.value || "");
              }}
            >
              {!chat && <span>$</span>}
              <input
                key={mode}
                ref={input}
                aria-label={chat ? "Question" : "Command"}
                maxLength={320}
                autoComplete="off"
                placeholder={chat ? "Ask about Raj…" : "Enter command…"}
                onKeyDown={(e) => {
                  if (!chat && ["ArrowUp", "ArrowDown"].includes(e.key)) {
                    e.preventDefault();
                    cursor.current = Math.min(
                      lines.length,
                      Math.max(
                        0,
                        cursor.current + (e.key === "ArrowUp" ? -1 : 1),
                      ),
                    );
                    e.currentTarget.value = lines[cursor.current]?.query || "";
                  }
                }}
              />
              <button aria-label="Send">
                <ArrowUp size={19} />
              </button>
            </form>
          </div>
        )}
      </DialogModal>
    </>
  );
}
