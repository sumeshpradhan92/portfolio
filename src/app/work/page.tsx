"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SiteNav } from "../components/SiteNav";
import { FolderTabCard } from "../components/FolderTabCard";
import { ArrowUpRight, Sparkle } from "../components/icons";

const allProjects = [
  {
    id: "spampilot",
    slug: "spampilot",
    url: "https://spampilot.online/",
    tabLabel: "• PRODUCT 01 — SPAMPILOT",
    title: "SpamPilot",
    category: "Email Deliverability SaaS",
    categoryKey: "saas",
    description:
      "A SaaS platform that shows teams exactly where their emails land — and why some of them never reach the inbox.",
    date: "Live / Beta",
    role: "Founder · Product & Engineering",
    timeline: "SaaS Product",
    team: "Solo Builder",
    imageSrc: "/images/spampilot.png",
    imageAlt: "SpamPilot email deliverability monitoring dashboard",
    tags: ["SAAS", "EMAIL", "DELIVERABILITY", "DNS", "MONITORING"],
    theme: "manila" as const,
    metrics: [
      { value: "4", label: "Mailbox Providers", color: "blue" as const },
      { value: "3", label: "Auth Checks", color: "purple" as const },
      { value: "Live", label: "Beta Release", color: "mint" as const },
    ],
  },
  {
    id: "rlc-abacus",
    slug: "rlc-abacus",
    url: "https://rlc-school-of-abacus.vercel.app/",
    tabLabel: "• PRODUCT 02 — RLC ABACUS",
    title: "RLC School of Abacus",
    category: "Education Platform",
    categoryKey: "education",
    description:
      "A school management platform moving RLC's day-to-day operations from manual processes to one centralised digital system.",
    date: "Ongoing",
    role: "Product & Full-Stack Developer",
    timeline: "Ongoing Build",
    team: "Solo, with RLC team",
    imageSrc: "/images/rlc.png",
    imageAlt: "RLC School of Abacus digital management platform",
    tags: ["EDTECH", "SCHOOL MGMT", "DASHBOARDS", "AUTH", "WEB APP"],
    theme: "yellow" as const,
    metrics: [
      { value: "4", label: "User Roles", color: "blue" as const },
      { value: "100%", label: "Web Based", color: "purple" as const },
      { value: "WIP", label: "Ongoing", color: "yellow" as const },
    ],
  },
  {
    id: "phytoai",
    slug: "phytoai",
    url: "https://www.phytoai.site/",
    tabLabel: "• PRODUCT 03 — PHYTOAI",
    title: "PhytoAI",
    category: "AI & Botany",
    categoryKey: "ai",
    description:
      "AI-assisted plant identification and botanical information, making plant knowledge instant and accessible.",
    date: "Live / Experimental",
    role: "Developer & Product Designer",
    timeline: "AI Project",
    team: "Solo Project",
    imageSrc: "/images/phytoai.png",
    imageAlt: "PhytoAI plant identification interface",
    tags: ["AI", "COMPUTER VISION", "BOTANY", "WEB APP"],
    theme: "dark" as const,
    metrics: [
      { value: "AI", label: "Plant ID", color: "blue" as const },
      { value: "CV", label: "Vision Models", color: "purple" as const },
      { value: "Beta", label: "Experimental", color: "mint" as const },
    ],
  },
  {
    id: "invoicefeecalc",
    slug: "invoicefeecalc",
    url: "https://invoicefeecalc.com/",
    tabLabel: "• PRODUCT 04 — INVOICEFEECALC",
    title: "InvoiceFeeCalc",
    category: "Fintech Utility",
    categoryKey: "fintech",
    description:
      "A free calculator that shows your real payout across payment gateways before you send an invoice.",
    date: "Live",
    role: "Developer & Product Designer",
    timeline: "Free Utility",
    team: "Solo Project",
    imageSrc: "/images/invoice.png",
    imageAlt: "InvoiceFeeCalc payment fee and invoice calculator",
    tags: ["FINTECH", "CALCULATOR", "PAYMENTS", "UTILITY"],
    theme: "manila" as const,
    metrics: [
      { value: "4", label: "Gateways", color: "blue" as const },
      { value: "2-Way", label: "Calculation", color: "purple" as const },
      { value: "Free", label: "To Use", color: "mint" as const },
    ],
  },
  {
    id: "devance-creator",
    slug: "devance-creator",
    url: "https://creator.devance.in/",
    tabLabel: "• PRODUCT 05 — DEVANCE CREATOR",
    title: "Devance Creator",
    category: "Creator Tools",
    categoryKey: "creator",
    description:
      "One clean home for a creator's links, identity, and online presence.",
    date: "Live",
    role: "Product Designer & Developer",
    timeline: "Web Platform",
    team: "Solo Project",
    imageSrc: "/images/creatoe.png",
    imageAlt: "Devance Creator profile and links platform",
    tags: ["CREATOR TOOLS", "PROFILES", "LINKS", "WEB APP"],
    theme: "yellow" as const,
    metrics: [
      { value: "1", label: "Unified Profile", color: "blue" as const },
      { value: "All", label: "Key Links", color: "purple" as const },
      { value: "Live", label: "Product", color: "mint" as const },
    ],
  },
];

const categories = [
  { key: "all", label: "ALL WORKS (05)" },
  { key: "saas", label: "SAAS" },
  { key: "education", label: "EDUCATION" },
  { key: "ai", label: "AI" },
  { key: "fintech", label: "FINTECH" },
  { key: "creator", label: "CREATOR" },
];

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProjects =
    selectedCategory === "all"
      ? allProjects
      : allProjects.filter((p) => p.categoryKey === selectedCategory);

  return (
    <div className="min-h-screen">
      <SiteNav />

      <main className="mx-auto w-full max-w-6xl px-4 py-12 md:py-20">
        {/* Header */}
        <div className="text-center">
          <span className="font-handwritten text-2xl font-bold text-amber-600 dark:text-amber-400">
            curated builds ✦
          </span>
          <h1 className="mt-1 font-pixel text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            CASE STUDIES
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-handwritten text-2xl sm:text-3xl text-zinc-600 dark:text-zinc-300">
            Real products designed from initial whiteboards to scalable frontend code.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`rounded-full px-4 py-2 font-mono text-xs font-bold transition-all ${
                selectedCategory === cat.key
                  ? "bg-[#FFE873] text-zinc-950 shadow-sm dark:bg-[#FDE047]"
                  : "border border-black/10 bg-white/70 text-zinc-700 hover:bg-white dark:border-white/10 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:bg-zinc-800"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => (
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
                slug={project.slug}
                projectUrl={project.url}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 rounded-3xl border-2 border-[#DFD8C9] bg-[#F7F3EB] p-8 sm:p-12 text-center dark:border-zinc-700/80 dark:bg-[#161822]">
          <h2 className="font-pixel text-3xl font-bold">WANT TO BUILD SOMETHING SIMILAR?</h2>
          <p className="mt-2 font-handwritten text-2xl text-zinc-600 dark:text-zinc-300">
            I help teams ship ambitious products fast without design debt.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-zinc-950 px-8 font-mono text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-transform hover:scale-105 active:scale-95 dark:bg-zinc-100 dark:text-zinc-950"
            >
              START A PROJECT
              <ArrowUpRight size={16} weight="bold" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
