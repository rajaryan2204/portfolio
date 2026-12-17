"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  ArrowUpRight,
  Copy,
  Check,
  Sun,
  Moon,
  FileText,
  Compass,
  FolderGit2,
} from "lucide-react";
import { profile } from "@/data/profile";
import { useStudio } from "./StudioContext";

interface CommandItem {
  id: string;
  group: "Navigate" | "Projects" | "Actions";
  label: string;
  hint: string;
  action: () => void;
}

export default function CommandPalette() {
  const { commandOpen, setCommandOpen, theme, toggleTheme } = useStudio();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (commandOpen && !dialog.open) {
      setQuery("");
      dialog.showModal();
      setTimeout(() => inputRef.current?.focus(), 20);
    } else if (!commandOpen && dialog.open) {
      dialog.close();
    }
  }, [commandOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setCommandOpen(false);
    };

    dialog.addEventListener("close", handleClose);

    let cleanupFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupFallback?.();
    };
  }, [setCommandOpen]);

  const jumpTo = useCallback(
    (hash: string) => {
      setCommandOpen(false);
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: "smooth" });
    },
    [setCommandOpen]
  );

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "nav-works",
        group: "Navigate",
        label: "Selected Works & Case Studies",
        hint: "#projects",
        action: () => jumpTo("#projects"),
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "About, SLIET & Metrics",
        hint: "#about",
        action: () => jumpTo("#about"),
      },
      {
        id: "nav-skills",
        group: "Navigate",
        label: "Skills & Kinetic Stack",
        hint: "#skills",
        action: () => jumpTo("#skills"),
      },
      {
        id: "nav-creds",
        group: "Navigate",
        label: "Certifications & GitHub Pulse",
        hint: "#achievements",
        action: () => jumpTo("#achievements"),
      },
      {
        id: "nav-journey",
        group: "Navigate",
        label: "Engineering Timeline",
        hint: "#journey",
        action: () => jumpTo("#journey"),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Contact & Direct Message",
        hint: "#contact",
        action: () => jumpTo("#contact"),
      },
      {
        id: "proj-techfest",
        group: "Projects",
        label: "TechFest 3D — WebGL Portal",
        hint: "techfest-3d-pi.vercel.app",
        action: () => {
          setCommandOpen(false);
          window.open("https://techfest-3d-pi.vercel.app", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "proj-arogya",
        group: "Projects",
        label: "ArogyaDesk (SIH 2026)",
        hint: "patient-case-taking-app.vercel.app",
        action: () => {
          setCommandOpen(false);
          window.open("https://patient-case-taking-app.vercel.app", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "proj-interviewx",
        group: "Projects",
        label: "InterviewX AI",
        hint: "interviewx-ai-one.vercel.app",
        action: () => {
          setCommandOpen(false);
          window.open("https://interviewx-ai-one.vercel.app", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "proj-slietvoice",
        group: "Projects",
        label: "SLIET Voice (CampusVoice)",
        hint: "slietvoice.in",
        action: () => {
          setCommandOpen(false);
          window.open("https://www.slietvoice.in", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "proj-visionx",
        group: "Projects",
        label: "VisionX — YOLOv8 Computer Vision",
        hint: "GitHub Repo",
        action: () => {
          setCommandOpen(false);
          window.open("https://github.com/rajaryan2204/VisionX", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: "Theme",
        action: () => {
          setCommandOpen(false);
          toggleTheme();
        },
      },
      {
        id: "act-email",
        group: "Actions",
        label: copied ? "Copied raj.aryan9242@gmail.com" : "Copy Email Address",
        hint: profile.email,
        action: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          } catch {
            // Ignore
          }
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Printable Resume (PDF)",
        hint: "/resume",
        action: () => {
          setCommandOpen(false);
          window.open("/resume", "_blank", "noopener,noreferrer");
        },
      },
    ],
    [theme, copied, toggleTheme, setCommandOpen, jumpTo]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [query, items]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cmd-palette-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="editorial-dialog max-w-xl overflow-hidden"
    >
      <div className="bg-surface text-foreground">
        <h1 id="cmd-palette-title" className="visually-hidden">
          Quick Command Palette
        </h1>

        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border">
          <Search className="w-4 h-4 text-accent shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, or action..."
            aria-label="Search portfolio commands"
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-foreground-subtle focus:outline-none"
          />
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="text-[11px] font-mono px-2 py-1 rounded border border-border text-foreground-subtle hover:text-foreground"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[55dvh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs font-mono text-foreground-subtle">
              No matching commands found.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="w-full px-3.5 py-2.5 rounded-xl hover:bg-surface-subtle text-left flex items-center justify-between gap-3 transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.group === "Navigate" && (
                    <Compass className="w-4 h-4 text-foreground-subtle group-hover:text-accent shrink-0" />
                  )}
                  {item.group === "Projects" && (
                    <FolderGit2 className="w-4 h-4 text-accent shrink-0" />
                  )}
                  {item.group === "Actions" && item.id === "act-theme" && (
                    theme === "dark" ? (
                      <Sun className="w-4 h-4 text-accent shrink-0" />
                    ) : (
                      <Moon className="w-4 h-4 text-accent shrink-0" />
                    )
                  )}
                  {item.group === "Actions" && item.id === "act-email" && (
                    copied ? (
                      <Check className="w-4 h-4 text-accent-pine shrink-0" />
                    ) : (
                      <Copy className="w-4 h-4 text-foreground-subtle group-hover:text-accent shrink-0" />
                    )
                  )}
                  {item.group === "Actions" && item.id === "act-resume" && (
                    <FileText className="w-4 h-4 text-foreground-subtle group-hover:text-accent shrink-0" />
                  )}

                  <span className="text-sm font-medium text-foreground truncate">
                    {item.label}
                  </span>
                </div>

                <span className="text-[11px] font-mono text-foreground-subtle flex items-center gap-1 shrink-0">
                  <span>{item.hint}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-accent" />
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </dialog>
  );
}
