"use client";

import React, { useState, useRef, useEffect } from "react";
import { Polaroid } from "./Polaroid";
import { WashiTape } from "./WashiTape";
import {
  ArrowUpRight,
  Copy,
  Check,
  EnvelopeSimple,
  GithubLogo,
  TwitterLogo,
  LinkedinLogo,
  InstagramLogo,
  Sparkle,
} from "./icons";

export function InteractiveContact() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Interactive Smiley Eyes cursor tracking
  const smileyRef = useRef<HTMLDivElement>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!smileyRef.current) return;
      const rect = smileyRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
      const distance = Math.min(
        4,
        Math.hypot(e.clientX - centerX, e.clientY - centerY) / 30
      );

      setEyeOffset({
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("sumesh@devance.in");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New project enquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:sumesh@devance.in?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="scroll-mt-16 py-10 sm:py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-4">
        {/* Interactive Smiley Face Badge */}
        <div className="flex flex-col items-center justify-center text-center">
          <div
            ref={smileyRef}
            className="group relative cursor-pointer select-none transition-transform duration-300 hover:scale-110 active:scale-95"
            onClick={handleCopyEmail}
            title="Click me to copy email!"
          >
            {/* Yellow Smiley Circle */}
            <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 items-center justify-center rounded-full border-3 sm:border-4 border-zinc-950 bg-[#FFE873] shadow-lg dark:border-amber-400">
              {/* Eyes with tracking */}
              <div className="absolute top-6 sm:top-7 md:top-8 flex gap-3 sm:gap-4">
                {/* Left Eye */}
                <div className="relative h-3 w-3 sm:h-4 sm:w-3.5 rounded-full bg-zinc-950">
                  <div
                    className="absolute h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-white transition-transform"
                    style={{
                      transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`,
                    }}
                  />
                </div>
                {/* Right Eye */}
                <div className="relative h-3 w-3 sm:h-4 sm:w-3.5 rounded-full bg-zinc-950">
                  <div
                    className="absolute h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-white transition-transform"
                    style={{
                      transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`,
                    }}
                  />
                </div>
              </div>

              {/* Smile Curve */}
              <div className="absolute bottom-4 sm:bottom-5 md:bottom-6 h-4 sm:h-5 w-8 sm:w-10 rounded-b-full border-b-3 sm:border-b-4 border-zinc-950 transition-all group-hover:h-5 sm:group-hover:h-6" />
            </div>
          </div>

          {/* Heading */}
          <h2 className="mt-4 font-pixel text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            LET&apos;S TALK
          </h2>
          <p className="mt-2 max-w-lg font-handwritten text-xl sm:text-2xl md:text-3xl text-zinc-600 dark:text-zinc-300 px-2">
            Got a project, a hard problem, or just want to say hi? Send it over.
            I read every message.
          </p>
        </div>

        {/* Contact Canvas Layout with Framed Polaroids */}
        <div className="relative mt-8 sm:mt-12 grid gap-8 lg:grid-cols-12 items-center">
          {/* Left Polaroid (Desktop only) */}
          <div className="hidden lg:flex lg:col-span-3 justify-center">
            <Polaroid
              src="/images/WhatsApp Image 2026-09-16 at 10.31.33 PM.jpeg"
              alt="Portrait framed polaroid"
              caption="sumesh Pradhan"
              subcaption="COLLABORATION"
              rotate={-5}
              tapeColor="yellow"
              className="w-56"
            />
          </div>

          {/* Center: Taped Yellow Legal Memo Pad Contact Form */}
          <div className="lg:col-span-6 w-full">
            <div className="relative rounded-2xl border-2 border-[#FACC15] bg-[#FEF9C3] dark:bg-[#1E1B12] dark:border-amber-600/80 p-4 sm:p-6 md:p-8 shadow-xl text-zinc-900 dark:text-zinc-100">
              <WashiTape color="yellow" rotate={-1.5} width="w-20 sm:w-24" position="top-center" />

              {/* Header Box */}
              <div className="flex items-center justify-between border-b border-amber-300 dark:border-amber-800/80 pb-3 sm:pb-4">
                <div className="rounded border-2 border-zinc-950 bg-white px-2.5 sm:px-3 py-1 font-pixel text-xs sm:text-sm font-bold tracking-wider text-zinc-950 dark:border-amber-400 dark:bg-amber-400 dark:text-zinc-950">
                  CONTACT FORM
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] font-bold text-amber-950 dark:text-amber-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  RESP: &lt; 24 HRS
                </div>
              </div>

              {submitted ? (
                <div className="my-6 sm:my-8 rounded-xl border border-emerald-400 bg-emerald-100 dark:bg-emerald-950/80 dark:border-emerald-700 p-4 sm:p-6 text-center text-emerald-950 dark:text-emerald-200">
                  <Sparkle size={28} weight="fill" className="mx-auto text-emerald-600 dark:text-emerald-400" />
                  <h4 className="mt-2 font-pixel text-lg sm:text-xl font-bold">MESSAGE RECEIVED!</h4>
                  <p className="mt-1 font-handwritten text-lg sm:text-xl">
                    Thanks for reaching out! I&apos;ll get back to you shortly. ✨
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-4 sm:mt-6 space-y-3.5 sm:space-y-4 font-mono text-xs">
                  <div>
                    <label className="block uppercase tracking-wider font-bold text-[11px] sm:text-xs text-amber-950 dark:text-amber-200">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-amber-300 bg-white/95 dark:bg-zinc-900/90 dark:border-zinc-700 dark:text-zinc-100 p-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-950 dark:focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block uppercase tracking-wider font-bold text-[11px] sm:text-xs text-amber-950 dark:text-amber-200">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-amber-300 bg-white/95 dark:bg-zinc-900/90 dark:border-zinc-700 dark:text-zinc-100 p-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-950 dark:focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block uppercase tracking-wider font-bold text-[11px] sm:text-xs text-amber-950 dark:text-amber-200">
                      Project Details / Note
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell me about your idea, timeline, or goal..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-amber-300 bg-white/95 dark:bg-zinc-900/90 dark:border-zinc-700 dark:text-zinc-100 p-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-950 dark:focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2">
                    <button
                      type="submit"
                      className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-md transition-transform hover:scale-105 active:scale-95 dark:bg-amber-400 dark:text-zinc-950"
                    >
                      <span>SEND DISPATCH</span>
                      <ArrowUpRight size={14} weight="bold" />
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex h-10 sm:h-12 items-center justify-center gap-1.5 rounded-full border border-amber-400 bg-white/90 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-200 px-4 font-mono text-xs font-bold text-zinc-900 shadow-sm transition-all hover:bg-white dark:hover:bg-zinc-700"
                    >
                      {copied ? <Check size={14} weight="bold" className="text-emerald-500" /> : <Copy size={14} />}
                      <span>{copied ? "COPIED TO CLIPBOARD!" : "COPY EMAIL"}</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Status Note */}
              <div className="mt-4 sm:mt-6 border-t border-amber-300 dark:border-amber-800/80 pt-3 sm:pt-4 text-center">
                <p className="font-handwritten text-base sm:text-lg font-bold text-amber-950 dark:text-amber-200">
                  🟢 Open to new client work, consulting, and full-time senior roles.
                </p>
              </div>
            </div>
          </div>

          {/* Right Polaroid (Desktop only) */}
          <div className="hidden lg:flex lg:col-span-3 justify-center">
            <Polaroid
              src="/images/WhatsApp Image 2026-09-16 at 10.31.35 PM.jpeg"
              alt="Retro workstation desk polaroid"
              caption="My lOve"
              subcaption="LAPTOP & AUDIO"
              rotate={6}
              tapeColor="mint"
              className="w-56"
            />
          </div>
        </div>

        {/* Social Pill Links */}
        <div className="mt-8 sm:mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <a
            href="https://github.com/sumeshbuilds"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 sm:px-4 sm:py-2 font-mono text-[11px] sm:text-xs font-bold text-zinc-800 shadow-sm transition-transform hover:scale-105 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            <GithubLogo size={14} weight="bold" />
            <span>GITHUB</span>
          </a>

          <a
            href="https://www.linkedin.com/in/sumesh-pradhan/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 sm:px-4 sm:py-2 font-mono text-[11px] sm:text-xs font-bold text-zinc-800 shadow-sm transition-transform hover:scale-105 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            <LinkedinLogo size={14} weight="bold" />
            <span>LINKEDIN</span>
          </a>

          <a
            href="https://x.com/sumeshbuilds"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 sm:px-4 sm:py-2 font-mono text-[11px] sm:text-xs font-bold text-zinc-800 shadow-sm transition-transform hover:scale-105 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            <TwitterLogo size={14} weight="bold" />
            <span>TWITTER/X</span>
          </a>

          <a
            href="https://www.instagram.com/sumesh.builds/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 sm:px-4 sm:py-2 font-mono text-[11px] sm:text-xs font-bold text-zinc-800 shadow-sm transition-transform hover:scale-105 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            <InstagramLogo size={14} weight="bold" />
            <span>INSTAGRAM</span>
          </a>

          <a
            href="mailto:sumesh@devance.in"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#FFE873] px-3.5 py-1.5 sm:px-4 sm:py-2 font-mono text-[11px] sm:text-xs font-bold text-zinc-950 shadow-sm transition-transform hover:scale-105 hover:bg-[#FDE047] dark:bg-[#FDE047] dark:text-zinc-950"
          >
            <EnvelopeSimple size={14} weight="bold" />
            <span>DIRECT MAIL</span>
          </a>
        </div>
      </div>
    </section>
  );
}
