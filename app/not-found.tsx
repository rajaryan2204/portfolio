"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { Magnetic } from "./components/MotionPrimitives";

export default function NotFound() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-6 text-center bg-background text-foreground">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-md border border-border bg-surface p-10 rounded-3xl space-y-5 shadow-2xl"
      >
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent">
          SIGNAL LOST // 404
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight">
          Page not{" "}
          <span className="font-serif italic font-normal text-accent">found.</span>
        </h1>
        <p className="text-foreground-muted text-sm leading-relaxed">
          The route you requested doesn&apos;t exist or has been relocated.
        </p>
        <Magnetic>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-white text-xs font-mono font-semibold hover:bg-accent-hover transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back Home</span>
          </Link>
        </Magnetic>
      </motion.div>
    </main>
  );
}
