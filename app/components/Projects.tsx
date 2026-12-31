"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Star,
  GitFork,
  GitBranch,
  Github,
  Globe,
} from "lucide-react";
import Gallery from "./Gallery";
import { PROJECTS, ProjectEntry } from "@/data/projects";
import { profile } from "@/data/profile";
import { GitHubRepository, getGitHubRepositories } from "@/lib/github";
import DialogModal from "./DialogModal";
import { Magnetic, TiltCard } from "./MotionPrimitives";

const REPO_FILTERS = [
  "All",
  "TypeScript",
  "Python",
  "Flutter / Dart",
  "JavaScript",
  "C++",
  "Other",
] as const;
type RepoFilterType = (typeof REPO_FILTERS)[number];

export default function Projects() {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [offline, setOffline] = useState(false);
  const [loading, setLoading] = useState(true);
  const [repoFilter, setRepoFilter] = useState<RepoFilterType>("All");
  const [allRepos, setAllRepos] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    null,
  );

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const res = await getGitHubRepositories(profile.username);
      if (!active) return;
      setOffline(!!res.isPlaceholder || !!res.error);
      if (res.repositories?.length) {
        setRepositories(res.repositories);
      }
      setLoading(false);
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const filteredRepos = useMemo(() => {
    if (repoFilter === "All") return repositories;
    return repositories.filter((repo) => {
      const effectiveLang = (
        profile.projectLanguages[repo.name] ||
        repo.language ||
        ""
      ).toLowerCase();
      if (repoFilter === "Flutter / Dart") {
        return (
          effectiveLang.includes("flutter") || effectiveLang.includes("dart")
        );
      }
      if (repoFilter === "Other") {
        const std = [
          "javascript",
          "typescript",
          "python",
          "c++",
          "c",
          "flutter",
          "dart",
        ];
        return !std.some((l) => effectiveLang.includes(l));
      }
      return effectiveLang.includes(repoFilter.toLowerCase());
    });
  }, [repositories, repoFilter]);

  const pixelRush = PROJECTS.find(p => p.id === "pixelrush")!;
  const featured = [PROJECTS[3], PROJECTS[0], PROJECTS[1]];

  return (
    <section id="projects" className="bound showcase">
      <div className="space-y-14">
        <div>
          <Gallery projects={featured} onSelect={setSelectedProject} />
          <button type="button" onClick={() => setSelectedProject(pixelRush)}
            className="flex items-center gap-4 text-left w-full py-5 border-b border-border hover:text-accent">
            <pixelRush.icon size={24} className="text-accent shrink-0" />
            <span className="flex flex-wrap items-baseline gap-x-4">
              <strong className="text-xl">PixelRush</strong>
              <span className="text-sm">{pixelRush.role} · SwiftUI &amp; AppKit</span>
            </span>
            <ArrowUpRight className="ml-auto shrink-0" size={20} />
          </button>
          <button
            className="archive-toggle"
            aria-controls="more-projects"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded
              ? "Hide other projects"
              : "Explore " +
                (PROJECTS.length - featured.length - 1) +
                " more projects"}{" "}
            <ArrowUpRight size={18} />
          </button>
          <div id="more-projects" hidden={!expanded}>
            {PROJECTS.filter((p) => p !== pixelRush && !featured.includes(p)).map((p) => (
              <button key={p.id} onClick={() => setSelectedProject(p)}>
                <p.icon size={22} />
                <strong>{p.title}</strong>
                <span>{p.role}</span>
                <ArrowUpRight size={20} />
              </button>
            ))}
          </div>
        </div>
        {/* Open-Source GitHub Repo Strip */}
        <div className="pt-10 border-t border-border space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-accent font-semibold block">
                {offline ? "PROJECT ARCHIVE" : "GITHUB ARCHIVE"}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                Public repositories ({loading ? "…" : repositories.length})
              </h3>
            </div>

            {!loading && repositories.length > 0 && (
              <div className="flex-balance gap-1.5">
                {REPO_FILTERS.map((filter) => {
                  const active = repoFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => {
                        setRepoFilter(filter);
                        setAllRepos(false);
                      }}
                      aria-pressed={active}
                      className={`text-xs px-3 py-1.5 rounded-full border font-mono transition-colors cursor-pointer ${
                        active
                          ? "bg-accent text-white border-accent font-semibold"
                          : "bg-surface border-border text-foreground-muted hover:text-foreground hover:border-accent"
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((sk) => (
                <div
                  key={sk}
                  className="p-5 rounded-2xl border border-border bg-surface animate-pulse space-y-3"
                >
                  <div className="h-4 bg-surface-subtle rounded w-2/3" />
                  <div className="h-3 bg-surface-subtle rounded w-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {!filteredRepos.length && (
                <p className="text-foreground-muted">
                  No matching repositories.{" "}
                  <a className="underline" href={profile.social.github}>
                    Visit GitHub
                  </a>
                </p>
              )}
              {filteredRepos.slice(0, allRepos ? undefined : 6).map((repo) => (
                <TiltCard key={repo.id} cursorLabel="CODE">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-full p-5 rounded-2xl border border-border bg-surface hover:border-accent transition-colors flex flex-col justify-between gap-3 group min-w-0"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <GitBranch className="w-3.5 h-3.5 text-accent shrink-0" />
                          <span className="text-sm font-mono font-medium text-foreground group-hover:text-accent transition-colors truncate">
                            {repo.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-background border border-border text-foreground-subtle shrink-0">
                          {profile.projectLanguages[repo.name] ||
                            repo.language ||
                            "Code"}
                        </span>
                      </div>

                      <p className="text-xs text-foreground-muted leading-relaxed line-clamp-2">
                        {repo.description ||
                          "Public software repository by Raj Aryan."}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-border/70 flex items-center justify-between text-xs font-mono text-foreground-subtle">
                      <div className="flex items-center gap-3">
                        {!offline && (
                          <>
                            <span className="inline-flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 text-accent" />
                              <span>{repo.stargazers_count}</span>
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="w-3.5 h-3.5" />
                              <span>{repo.forks_count}</span>
                            </span>
                          </>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 text-foreground-muted group-hover:text-accent transition-colors">
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                </TiltCard>
              ))}
            </div>
          )}
          {filteredRepos.length > 6 && (
            <button
              className="sub-link text-sm font-bold"
              aria-expanded={allRepos}
              onClick={() => setAllRepos(!allRepos)}
            >
              {allRepos
                ? "Show fewer repositories"
                : "Show all " + filteredRepos.length + " repositories"}
            </button>
          )}
        </div>
      </div>

      {/* Native Case Study Dialog */}
      <DialogModal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        labelledBy="case-study-title"
        maxWidthClass="max-w-2xl"
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="space-y-2 pr-10 border-b border-border pb-4">
              <div className="flex items-center gap-2 text-xs font-mono text-accent">
                <span>Project {selectedProject.num}</span>
                <span>·</span>
                <span>{selectedProject.role}</span>
              </div>
              <h1
                id="case-study-title"
                className="font-display text-2xl sm:text-3xl font-bold text-foreground"
              >
                {selectedProject.title}
              </h1>
              <p className="text-xs font-mono text-foreground-subtle">
                {selectedProject.stack}
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-sm sm:text-base text-foreground-muted leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="p-4 rounded-xl border border-border bg-background space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-accent font-semibold block">
                  System Architecture
                </span>
                <p className="text-xs sm:text-sm text-foreground leading-relaxed font-mono">
                  {selectedProject.architectureNote}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedProject.highlights.map((h) => (
                  <div
                    key={h}
                    className="px-3 py-2 rounded-lg border border-border bg-background text-xs font-mono text-foreground"
                  >
                    ✓ {h}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
              {selectedProject.liveUrl.startsWith("http") &&
              !selectedProject.liveUrl.includes("github.com") ? (
                <Magnetic>
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-accent text-white text-xs font-mono font-semibold hover:bg-accent-hover transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>{selectedProject.id === "pixelrush" ? "Visit PixelRush" : "Open Live App"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </Magnetic>
              ) : (
                <span className="text-xs font-mono text-foreground-subtle">
                  {selectedProject.githubUrl ? "Project repository" : "Mobile app · Case study"}
                </span>
              )}

              {selectedProject.githubUrl && <Magnetic>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-border bg-background hover:border-foreground text-xs font-mono text-foreground transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>View GitHub Source ↗</span>
                </a>
              </Magnetic>}
            </div>
          </div>
        )}
      </DialogModal>
    </section>
  );
}
