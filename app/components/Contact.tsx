"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  CheckCircle2,
  ArrowRight,
  Loader2,
  Send,
} from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { Magnetic, RevealLine, TiltCard } from "./MotionPrimitives";

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Team Collaboration / Hackathon",
    message: "",
  });

  const mailtoLink = `mailto:${profile.email}?subject=${encodeURIComponent(
    formData.subject || "Message from Portfolio"
  )}&body=${encodeURIComponent(
    `Hi Raj,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
  )}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    setSubmitting(true);
    setStatusMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if(!res.ok || !(await res.json()).success) throw new Error();
      setSubmitted(true);
      setStatusMessage("Message received.");
    } catch {
      setStatusMessage("Could not save your message. Please retry or send it by email.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 max-w-6xl mx-auto px-5 sm:px-8"
    >
      <div className="space-y-12">
        <div className="space-y-3 border-b border-border pb-6">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-accent font-semibold block">
            07 // GET IN TOUCH
          </span>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.05]">
            <RevealLine>
              Let&apos;s build something{" "}
              <span className="font-serif italic font-normal text-accent">
                unforgettable.
              </span>
            </RevealLine>
          </h2>
          <p className="text-sm sm:text-base text-foreground-muted max-w-xl leading-relaxed">
            Have an idea, hackathon, or AI &amp; 3D engineering collaboration in mind? Drop a note directly below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <TiltCard cursorLabel="MAIL">
              <a
                href={`mailto:${profile.email}`}
                className="p-5 rounded-2xl border border-border bg-surface hover:border-accent transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono text-foreground-subtle block uppercase tracking-wider">
                      Direct Email
                    </span>
                    <span className="text-sm font-mono text-foreground font-medium truncate block">
                      {profile.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-foreground-subtle group-hover:text-accent shrink-0" />
              </a>
            </TiltCard>

            <TiltCard cursorLabel="GIT">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl border border-border bg-surface hover:border-accent transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Github className="w-4 h-4 text-foreground shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono text-foreground-subtle block uppercase tracking-wider">
                      GitHub
                    </span>
                    <span className="text-sm font-mono text-foreground font-medium truncate block">
                      github.com/{profile.username}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-foreground-subtle group-hover:text-accent shrink-0" />
              </a>
            </TiltCard>

            <TiltCard cursorLabel="IN">
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl border border-border bg-surface hover:border-accent transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Linkedin className="w-4 h-4 text-foreground shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono text-foreground-subtle block uppercase tracking-wider">
                      LinkedIn
                    </span>
                    <span className="text-sm font-mono text-foreground font-medium truncate block">
                      linkedin.com/in/raj-aryan2204
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-foreground-subtle group-hover:text-accent shrink-0" />
              </a>
            </TiltCard>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div role="status" aria-live="polite" className={submitted?"visually-hidden":"mb-3 text-sm font-medium"}>
              {statusMessage} {!submitted && statusMessage && <a className="underline" href={mailtoLink}>Open email draft</a>}
            </div>

            {submitted ? (
              <div className="p-8 rounded-3xl border border-border bg-surface text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-accent-pine mx-auto" />
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    Message Received
                  </h3>
                  <p className="text-sm text-foreground-muted leading-relaxed max-w-md mx-auto">
                    Thank you,{" "}
                    <span className="font-medium text-foreground">{formData.name}</span>. Your message has been saved.
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Magnetic>
                    <a
                      href={mailtoLink}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-mono font-medium rounded-full bg-accent text-white hover:bg-accent-hover transition-colors"
                    >
                      <span>Open in Mail Client</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </Magnetic>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setStatusMessage("");
                      setFormData({
                        name: "",
                        email: "",
                        subject: "Team Collaboration / Hackathon",
                        message: "",
                      });
                    }}
                    className="text-xs font-mono text-foreground-muted hover:text-foreground underline px-3 py-2 cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                aria-labelledby="contact-form-heading"
                className="space-y-4 bg-surface p-6 sm:p-8 rounded-3xl border border-border"
              >
                <div className="flex items-center justify-between pb-3 border-b border-border">
                  <span
                    id="contact-form-heading"
                    className="text-xs font-mono text-foreground-muted uppercase tracking-wider font-semibold"
                  >
                    Direct Message
                  </span>
                  <span className="text-[11px] font-mono text-accent flex items-center gap-1.5">
                    <Send className="w-3 h-3" />
                    <span>Contact form</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono text-foreground-muted mb-1.5"
                    >
                      Your Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="editorial-input w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-foreground placeholder:text-foreground-subtle/60 focus:border-accent"
                      placeholder="e.g. Alex Sharma"
                    />
                    <p className="field-error">Please enter your name.</p>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono text-foreground-muted mb-1.5"
                    >
                      Your Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="editorial-input w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-foreground placeholder:text-foreground-subtle/60 focus:border-accent"
                      placeholder="alex@example.com"
                    />
                    <p className="field-error">
                      Enter an email address in the format you@example.com.
                    </p>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono text-foreground-muted mb-1.5"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="editorial-input w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-foreground focus:border-accent"
                  >
                    <option value="Team Collaboration / Hackathon">
                      Team Collaboration / Hackathon
                    </option>
                    <option value="Open Source / Project Contribution">
                      Open Source / Project Contribution
                    </option>
                    <option value="Control Systems & Engineering Inquiry">
                      Control Systems &amp; Engineering Inquiry
                    </option>
                    <option value="Internship / Work Opportunity">
                      Internship / Work Opportunity
                    </option>
                    <option value="General Conversation / Connect">
                      General Conversation / Connect
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono text-foreground-muted mb-1.5"
                  >
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="editorial-input w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-foreground placeholder:text-foreground-subtle/60 focus:border-accent resize-y"
                    placeholder="Tell me about your project, idea, or team..."
                  />
                  <p className="field-error">
                    Please write a short message before sending.
                  </p>
                </div>

                <Magnetic className="w-full">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-mono font-semibold uppercase tracking-wider rounded-full bg-accent text-white hover:bg-accent-hover transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send message</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </Magnetic>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
