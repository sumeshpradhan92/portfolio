"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FolderTabCard } from "./FolderTabCard";
import { WashiTape } from "./WashiTape";
import { X, ArrowUpRight, Check, Sparkle, Eye } from "./icons";

interface ProjectDetails {
  id: string;
  url: string;
  tabLabel: string;
  title: string;
  category: string;
  description: string;
  date: string;
  role: string;
  timeline: string;
  team: string;
  imageSrc: string;
  imageAlt: string;
  tags: string[];
  theme: "manila" | "dark" | "yellow";
  metrics: { value: string; label: string; color: "blue" | "purple" | "mint" | "yellow" }[];
  overview: string;
  challenges: string[];
  solutions: string[];
  results: string[];
}

const projects: ProjectDetails[] = [
  {
    id: "spampilot",
    url: "https://spampilot.online/",
    tabLabel: "• PRODUCT 01 — SPAMPILOT",
    title: "SpamPilot",
    category: "Email Deliverability SaaS",
    description:
      "A SaaS platform that shows teams exactly where their emails land — and why some of them never reach the inbox.",
    date: "Live / Beta",
    role: "Founder · Product & Engineering",
    timeline: "SaaS Product",
    team: "Solo Builder",
    imageSrc:
      "/images/spampilot.png",
    imageAlt: "SpamPilot email deliverability monitoring dashboard",
    tags: ["SAAS", "EMAIL", "DELIVERABILITY", "DNS", "MONITORING"],
    theme: "manila",
    metrics: [
      { value: "4", label: "Mailbox Providers", color: "blue" },
      { value: "3", label: "Auth Checks", color: "purple" },
      { value: "Live", label: "Beta Release", color: "mint" },
    ],
    overview:
      "SpamPilot is a SaaS platform that helps teams monitor email deliverability and understand where their emails are landing. It checks inbox placement across Gmail, Outlook, Yahoo, and Zoho while monitoring authentication and domain reputation signals.",
    challenges: [
      "Emails silently landing in spam with no visibility into why.",
      "Diagnosing SPF, DKIM, and DMARC misconfigurations across sending domains.",
      "Keeping inbox placement checks running reliably across major providers.",
    ],
    solutions: [
      "Automated inbox placement testing across Gmail, Outlook, Yahoo, and Zoho.",
      "SPF, DKIM, DMARC and domain blacklist monitoring with clear pass/fail signals.",
      "Scheduled monitoring with email/Slack alerts and downloadable deliverability reports.",
    ],
    results: [
      "Live / Beta SaaS product available to teams.",
      "Centralised deliverability dashboard replacing manual, one-off checks.",
      "Actionable reports that help senders fix authentication and placement issues.",
    ],
  },
  {
    id: "rlc-abacus",
    url: "https://rlc-school-of-abacus.vercel.app/",
    tabLabel: "• PRODUCT 02 — RLC ABACUS",
    title: "RLC School of Abacus",
    category: "Education Platform",
    description:
      "A school management platform moving RLC's day-to-day operations from manual processes to one centralised digital system.",
    date: "Ongoing",
    role: "Product & Full-Stack Developer",
    timeline: "Ongoing Build",
    team: "Solo, with RLC team",
    imageSrc: "/images/rlc.png",
    imageAlt: "RLC School of Abacus digital management platform",
    tags: ["EDTECH", "SCHOOL MGMT", "DASHBOARDS", "AUTH", "WEB APP"],
    theme: "yellow",
    metrics: [
      { value: "4", label: "User Roles", color: "blue" },
      { value: "100%", label: "Web Based", color: "purple" },
      { value: "WIP", label: "Ongoing", color: "yellow" },
    ],
    overview:
      "A custom digital platform being developed for RLC – The School of Abacus, Bhawanipatna, moving school operations from manual processes to a centralised digital system with dedicated workflows for students, parents, teachers, and administrators.",
    challenges: [
      "Replacing manual, paper-based school operations with structured digital workflows.",
      "Serving four distinct user groups: students, parents, teachers, and administrators.",
      "Keeping parent communication and academic data in one reliable system.",
    ],
    solutions: [
      "Dedicated management workflows for students, parents, teachers, and administrators.",
      "Student and parent access plus enquiry workflows on the public website.",
      "Authentication, admin dashboards, and centralised academic data.",
    ],
    results: [
      "Ongoing build with the school, moving operations online.",
      "Public website live with the school's programme and information architecture.",
      "Student/parent access and enquiry workflows in place.",
    ],
  },
  {
    id: "phytoai",
    url: "https://www.phytoai.site/",
    tabLabel: "• PRODUCT 03 — PHYTOAI",
    title: "PhytoAI",
    category: "AI & Botany",
    description:
      "AI-assisted plant identification and botanical information, making plant knowledge instant and accessible.",
    date: "Live / Experimental",
    role: "Developer & Product Designer",
    timeline: "AI Project",
    team: "Solo Project",
    imageSrc: "/images/phytoai.png",
    imageAlt: "PhytoAI plant identification interface",
    tags: ["AI", "COMPUTER VISION", "BOTANY", "WEB APP"],
    theme: "dark",
    metrics: [
      { value: "AI", label: "Plant ID", color: "blue" },
      { value: "CV", label: "Vision Models", color: "purple" },
      { value: "Beta", label: "Experimental", color: "mint" },
    ],
    overview:
      "PhytoAI is a project combining an interest in botany with artificial intelligence. The platform is built around AI-assisted plant identification and botanical information, exploring how computer vision can make botanical knowledge more accessible.",
    challenges: [
      "Making botanical knowledge more accessible to non-experts.",
      "Identifying plants accurately from user-supplied images.",
      "Presenting rich botanical data in a clear, usable interface.",
    ],
    solutions: [
      "AI-assisted plant identification from images.",
      "A botanical information layer alongside every identification.",
      "A clean, accessible web experience for exploring plant data.",
    ],
    results: [
      "Live / experimental platform exploring AI and botany.",
      "Computer vision applied to real plant identification.",
      "A foundation for making botanical knowledge more accessible.",
    ],
  },
  {
    id: "invoicefeecalc",
    url: "https://invoicefeecalc.com/",
    tabLabel: "• PRODUCT 04 — INVOICEFEECALC",
    title: "InvoiceFeeCalc",
    category: "Fintech Utility",
    description:
      "A free calculator that shows your real payout across payment gateways before you send an invoice.",
    date: "Live",
    role: "Developer & Product Designer",
    timeline: "Free Utility",
    team: "Solo Project",
    imageSrc: "/images/invoice.png",
    imageAlt: "InvoiceFeeCalc payment fee and invoice calculator",
    tags: ["FINTECH", "CALCULATOR", "PAYMENTS", "UTILITY"],
    theme: "manila",
    metrics: [
      { value: "4", label: "Gateways", color: "blue" },
      { value: "2-Way", label: "Calculation", color: "purple" },
      { value: "Free", label: "To Use", color: "mint" },
    ],
    overview:
      "InvoiceFeeCalc is a free financial utility built for freelancers, SaaS founders, agencies, creators, and businesses that need to understand payment-processing costs before sending an invoice.",
    challenges: [
      "Payment fees differ across gateways and regions, making net payouts hard to predict.",
      "Users need to know their real payout, not just a headline percentage.",
      "Working backwards from a desired take-home amount to an invoice total.",
    ],
    solutions: [
      "Multi-gateway fee logic across Stripe, PayPal, Square, and Lemon Squeezy.",
      "Real-time fee and payout comparison across regions and gateways.",
      "Reverse calculation to determine how much to invoice for a target amount.",
    ],
    results: [
      "Live, free-to-use financial utility.",
      "Instant net-payout clarity before invoicing.",
      "Side-by-side gateway comparison in one place.",
    ],
  },
  {
    id: "devance-creator",
    url: "https://creator.devance.in/",
    tabLabel: "• PRODUCT 05 — DEVANCE CREATOR",
    title: "Devance Creator",
    category: "Creator Tools",
    description:
      "One clean home for a creator's links, identity, and online presence.",
    date: "Live",
    role: "Product Designer & Developer",
    timeline: "Web Platform",
    team: "Solo Project",
    imageSrc: "/images/creatoe.png",
    imageAlt: "Devance Creator profile and links platform",
    tags: ["CREATOR TOOLS", "PROFILES", "LINKS", "WEB APP"],
    theme: "yellow",
    metrics: [
      { value: "1", label: "Unified Profile", color: "blue" },
      { value: "All", label: "Key Links", color: "purple" },
      { value: "Live", label: "Product", color: "mint" },
    ],
    overview:
      "Devance Creator is a creator-focused web platform that brings a creator's important links, identity, and online presence together in one place, instead of forcing audiences to navigate across multiple platforms.",
    challenges: [
      "Creators lose audiences across fragmented social platforms.",
      "Building a clean, centralised digital presence outside social silos.",
      "Keeping creator profiles fast and responsive across devices.",
    ],
    solutions: [
      "Unified creator profiles with identity and links in one place.",
      "Simple link management for curating an online presence.",
      "A responsive, clean frontend focused on the creator's brand.",
    ],
    results: [
      "Live platform for creators.",
      "A centralised presence instead of scattered links.",
      "Simple, fast creator profiles.",
    ],
  },
];

export function CaseStudies() {
  const [selectedProject, setSelectedProject] = useState<ProjectDetails | null>(null);

  return (
    <section id="work" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-4">
        {/* Section Header */}
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="font-handwritten text-2xl font-bold text-amber-600 dark:text-amber-400">
            explore my work! ✦
          </span>
          <h2 className="mt-1 font-pixel text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            FEATURED WORKS
          </h2>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Deep-dive case studies designed and coded end-to-end.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-12 lg:grid-cols-2">
          {projects.map((project, idx) => (
            <div key={project.id} className={idx === 0 ? "lg:col-span-2" : ""}>
              <FolderTabCard
                tabLabel={project.tabLabel}
                title={project.title}
                description={project.description}
                category={project.category}
                tags={project.tags}
                metrics={project.metrics}
                imageSrc={project.imageSrc}
                imageAlt={project.imageAlt}
                theme={project.theme}
                date={project.date}
                role={project.role}
                timeline={project.timeline}
                team={project.team}
                projectUrl={project.url}
                onOpenModal={() => setSelectedProject(project)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal Drawer */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-2 border-[#DFD8C9] bg-[#FCFAF7] p-6 sm:p-10 shadow-2xl dark:border-zinc-800 dark:bg-[#181A20]"
            role="dialog"
            aria-modal="true"
          >
            {/* Top Tape & Close Button */}
            <WashiTape color="yellow" rotate={-2} width="w-24" position="top-center" />
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-zinc-800 shadow-sm hover:scale-110 active:scale-95 dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-100"
              aria-label="Close modal"
            >
              <X size={18} weight="bold" />
            </button>

            {/* Header info */}
            <div className="mt-2">
              <span className="inline-block rounded-md border border-amber-300 bg-[#FFE873] px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-amber-950">
                {selectedProject.category}
              </span>
              <h3 className="mt-3 font-pixel text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                {selectedProject.title}
              </h3>
              <p className="mt-2 text-base text-zinc-600 dark:text-zinc-300">
                {selectedProject.description}
              </p>
              <a
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 font-mono text-xs font-bold text-white shadow-sm transition-transform hover:scale-105 active:scale-95 dark:bg-amber-400 dark:text-zinc-950"
              >
                VISIT LIVE SITE
                <ArrowUpRight size={14} weight="bold" />
              </a>
            </div>

            {/* Meta chips */}
            <div className="mt-4 flex flex-wrap gap-2">
              <div className="rounded border border-blue-200 bg-blue-50 px-3 py-1 text-xs text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/50 dark:text-blue-200">
                <strong className="font-mono uppercase text-[10px]">Role:</strong> {selectedProject.role}
              </div>
              <div className="rounded border border-amber-200 bg-amber-50 px-3 py-1 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/50 dark:text-amber-200">
                <strong className="font-mono uppercase text-[10px]">Timeline:</strong> {selectedProject.timeline}
              </div>
              <div className="rounded border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/50 dark:text-emerald-200">
                <strong className="font-mono uppercase text-[10px]">Team:</strong> {selectedProject.team}
              </div>
            </div>

            {/* Project Image */}
            <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/10 bg-zinc-900">
              <Image
                src={selectedProject.imageSrc}
                alt={selectedProject.imageAlt}
                fill
                className="object-cover"
              />
            </div>

            {/* Metrics Showcase */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {selectedProject.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-black/10 bg-white p-3 text-center shadow-sm dark:border-white/10 dark:bg-zinc-900"
                >
                  <p className="font-pixel text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                    {m.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase text-zinc-500 dark:text-zinc-400">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Overview */}
            <div className="mt-8">
              <h4 className="font-pixel text-lg font-bold text-zinc-900 dark:text-zinc-100">
                PROJECT OVERVIEW
              </h4>
              <p className="mt-2 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                {selectedProject.overview}
              </p>
            </div>

            {/* Key Challenges */}
            <div className="mt-6">
              <h4 className="font-pixel text-lg font-bold text-zinc-900 dark:text-zinc-100">
                CHALLENGES TACKLED
              </h4>
              <ul className="mt-2 space-y-2">
                {selectedProject.challenges.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                    <span className="mt-1 h-2 w-2 rounded-full bg-rose-500" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solutions */}
            <div className="mt-6">
              <h4 className="font-pixel text-lg font-bold text-zinc-900 dark:text-zinc-100">
                DESIGN & ENGINEERING SOLUTIONS
              </h4>
              <ul className="mt-2 space-y-2">
                {selectedProject.solutions.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                    <Check size={16} weight="bold" className="mt-0.5 text-emerald-500 shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Results */}
            <div className="mt-6">
              <h4 className="font-pixel text-lg font-bold text-zinc-900 dark:text-zinc-100">
                IMPACT & RESULTS
              </h4>
              <ul className="mt-2 space-y-2">
                {selectedProject.results.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                    <Sparkle size={16} weight="fill" className="mt-0.5 text-amber-500 shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Close CTA */}
            <div className="mt-8 flex justify-end">
              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-full bg-zinc-950 px-6 py-2.5 font-mono text-xs font-bold text-white shadow-md hover:scale-105 active:scale-95 dark:bg-zinc-50 dark:text-zinc-950"
              >
                CLOSE DOSSIER
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
