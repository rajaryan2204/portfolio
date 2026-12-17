"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Linkedin,
  Eye,
  Check,
  Maximize2,
} from "lucide-react";
import DialogModal from "./DialogModal";
import { Magnetic, RevealLine, TiltCard } from "./MotionPrimitives";

export default function Certifications() {
  const [certModalOpen, setCertModalOpen] = useState(false);
  const linkedinCertUrl =
    "https://www.linkedin.com/in/raj-aryan2204/details/certifications/";

  const modules = [
    "Introduction to AI",
    "Maximize Productivity With AI Tools",
    "Discover the Art of Prompting",
    "Use AI Responsibly",
    "Stay Ahead of the AI Curve",
  ];

  return (
    <section
      id="achievements"
      className="py-20 md:py-28 max-w-6xl mx-auto px-5 sm:px-8 border-b border-border"
    >
      <div className="space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-accent font-semibold block mb-2">
              04 // CREDENTIALS
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
              <RevealLine>
                Verified{" "}
                <span className="font-serif italic font-normal text-accent">
                  credentials.
                </span>
              </RevealLine>
            </h2>
          </div>

          <Magnetic>
            <a
              href={linkedinCertUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border hover:border-accent text-foreground text-xs font-mono font-medium transition-colors self-start sm:self-auto"
            >
              <Linkedin className="w-3.5 h-3.5 text-accent" />
              <span>LinkedIn Certifications ↗</span>
            </a>
          </Magnetic>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive 3D Perspective Tilt Certificate */}
          <div className="lg:col-span-7">
            <TiltCard cursorLabel="ZOOM">
              <button
                type="button"
                onClick={() => setCertModalOpen(true)}
                className="w-full rounded-3xl border border-border bg-surface p-4 sm:p-6 flex flex-col gap-4 text-left group relative cursor-pointer shadow-xl"
                aria-label="Open full-resolution Google AI Essentials certificate"
              >
                <div className="relative w-full rounded-2xl border border-border overflow-hidden bg-white">
                  <Image
                    src="/images/google-ai-certificate.png"
                    alt="Google AI Essentials Certificate - Raj Aryan"
                    width={1400}
                    height={990}
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="w-full h-auto object-cover block group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-mono text-xs font-medium backdrop-blur-[1px]">
                    <Eye className="w-4 h-4" />
                    <span>Inspect Full Resolution</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-foreground-muted w-full">
                  <span className="inline-flex items-center gap-1.5 text-accent-pine font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Official Google Career Certificate</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-foreground-subtle group-hover:text-accent transition-colors">
                    <span>Expand</span>
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            </TiltCard>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] font-semibold inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-muted text-accent border border-accent/25">
                <Sparkles className="w-3 h-3" />
                <span>Google Certified</span>
              </span>
              <span className="text-xs font-mono text-foreground-subtle">
                Jun 27, 2026
              </span>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display text-3xl font-bold text-foreground tracking-tight">
                Google AI Essentials
              </h3>
              <p className="text-xs font-mono text-foreground-muted">
                Issued by <strong className="text-foreground">Google</strong> via Coursera
              </p>
              <p className="text-xs font-mono text-foreground-subtle">
                Credential ID:{" "}
                <span className="font-semibold text-foreground">GRWZTXD42969</span>
              </p>
            </div>

            <div className="pt-4 border-t border-border space-y-2.5">
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-foreground-subtle block font-semibold">
                5 Specialization Courses
              </span>
              <ul className="space-y-2 text-xs sm:text-sm">
                {modules.map((mod, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span className="text-foreground-muted">{mod}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-border flex flex-wrap gap-3">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => setCertModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-accent text-white font-mono text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Full Certificate</span>
                </button>
              </Magnetic>

              <Magnetic>
                <a
                  href="https://coursera.org/verify/specialization/GRWZTXD42969"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full border border-border bg-surface text-foreground font-mono text-xs font-medium hover:border-accent transition-colors"
                >
                  <span>Verify on Coursera</span>
                  <ExternalLink className="w-3.5 h-3.5 text-accent" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      <DialogModal
        isOpen={certModalOpen}
        onClose={() => setCertModalOpen(false)}
        labelledBy="cert-modal-title"
        maxWidthClass="max-w-4xl"
      >
        <div className="space-y-4">
          <div className="pr-10 pb-3 border-b border-border flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent shrink-0" />
            <h1
              id="cert-modal-title"
              className="font-display text-base sm:text-lg font-bold text-foreground"
            >
              Google AI Essentials — Raj Aryan (Jun 27, 2026)
            </h1>
          </div>

          <div className="rounded-xl bg-background p-2 border border-border flex items-center justify-center">
            <Image
              src="/images/google-ai-certificate.png"
              alt="Google AI Essentials Certificate Full View"
              width={1400}
              height={990}
              sizes="(max-width: 768px) 92vw, 760px"
              className="max-h-[65dvh] w-auto object-contain block rounded-lg"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-border text-xs font-mono text-foreground-muted">
            <span>
              Credential ID:{" "}
              <strong className="text-foreground">GRWZTXD42969</strong>
            </span>
            <a
              href="https://coursera.org/verify/specialization/GRWZTXD42969"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-white font-semibold hover:bg-accent-hover transition-colors"
            >
              <span>Verify on Coursera Official</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </DialogModal>
    </section>
  );
}
