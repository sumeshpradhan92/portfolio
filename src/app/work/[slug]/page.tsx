import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteNav } from "../../components/SiteNav";
import { WashiTape } from "../../components/WashiTape";
import { ArrowLeft, ArrowUpRight, Check, Sparkle } from "../../components/icons";

interface CaseStudyData {
  slug: string;
  url: string;
  tabLabel: string;
  title: string;
  category: string;
  subtitle: string;
  date: string;
  role: string;
  timeline: string;
  team: string;
  client: string;
  imageSrc: string;
  imageAlt: string;
  heroMetrics: { value: string; label: string; color: "blue" | "purple" | "mint" | "yellow" }[];
  overview: string;
  problem: string;
  designDecisions: { title: string; desc: string }[];
  techStack: string[];
  results: string[];
  nextSlug?: string;
  nextTitle?: string;
}

const caseStudies: Record<string, CaseStudyData> = {
  spampilot: {
    slug: "spampilot",
    url: "https://spampilot.online/",
    tabLabel: "• PRODUCT 01 — SPAMPILOT",
    title: "SpamPilot — Email Deliverability Monitoring Platform",
    category: "Email Deliverability SaaS",
    subtitle: "Monitoring inbox placement and email authentication so teams know where their mail actually lands.",
    date: "Live / Beta",
    role: "Founder · Product & Engineering",
    timeline: "SaaS Product",
    team: "Solo Builder",
    client: "SpamPilot — Self-initiated",
    imageSrc: "/images/spampilot.png",
    imageAlt: "SpamPilot email deliverability monitoring dashboard",
    heroMetrics: [
      { value: "4", label: "Mailbox Providers", color: "blue" },
      { value: "3", label: "Auth Checks", color: "purple" },
      { value: "Live", label: "Beta Release", color: "mint" },
    ],
    overview:
      "SpamPilot is a SaaS platform built to help teams monitor email deliverability and understand where their emails are landing. The platform checks inbox placement across major providers while monitoring authentication and domain reputation signals.",
    problem:
      "Senders often have no visibility into why their emails land in spam. Without monitoring across mailbox providers, SPF, DKIM, DMARC, and blacklists, deliverability problems go unnoticed until campaigns already underperform.",
    designDecisions: [
      {
        title: "Automated Inbox Placement Tests",
        desc: "Scheduled tests across Gmail, Outlook, Yahoo, and Zoho show exactly where mail lands — inbox, promotions, or spam.",
      },
      {
        title: "Authentication & Blacklist Monitoring",
        desc: "Continuous checks on SPF, DKIM, DMARC, and domain blacklists surface misconfigurations before they hurt deliverability.",
      },
      {
        title: "Alerts & Downloadable Reports",
        desc: "Email and Slack alerts plus exportable reports turn raw signals into a shared, actionable deliverability picture.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "SPF / DKIM / DMARC", "Email & Slack Alerts"],
    results: [
      "Live / Beta SaaS product available to teams.",
      "Centralised deliverability dashboard replacing manual, one-off checks.",
      "Actionable reports that help senders fix authentication and placement issues.",
    ],
    nextSlug: "rlc-abacus",
    nextTitle: "RLC School of Abacus — School Management System",
  },
  "rlc-abacus": {
    slug: "rlc-abacus",
    url: "https://rlc-school-of-abacus.vercel.app/",
    tabLabel: "• PRODUCT 02 — RLC ABACUS",
    title: "RLC School of Abacus — School Management System",
    category: "Education Platform",
    subtitle: "Moving a school's operations from manual, paper-based processes to a centralised digital platform.",
    date: "Ongoing",
    role: "Product & Full-Stack Developer",
    timeline: "Ongoing Build",
    team: "Solo, with RLC team",
    client: "RLC – The School of Abacus, Bhawanipatna",
    imageSrc: "/images/rlc.png",
    imageAlt: "RLC School of Abacus digital management platform",
    heroMetrics: [
      { value: "4", label: "User Roles", color: "blue" },
      { value: "100%", label: "Web Based", color: "purple" },
      { value: "Ongoing", label: "Development", color: "yellow" },
    ],
    overview:
      "A custom digital platform being developed for RLC – The School of Abacus, Bhawanipatna. The project moves school operations from manual processes to a centralised digital system with dedicated workflows for students, parents, teachers, and administrators.",
    problem:
      "School operations at RLC were run on manual, paper-based processes, making it hard to track students, communicate with parents, and keep academic data in one reliable place.",
    designDecisions: [
      {
        title: "Role-Based Workflows",
        desc: "Dedicated flows for students, parents, teachers, and administrators keep every user focused on what matters to them.",
      },
      {
        title: "Student & Parent Access",
        desc: "Public website entry points for student and parent access alongside enquiry workflows and programme information.",
      },
      {
        title: "Centralised Academic Data",
        desc: "Admin dashboards manage student records and academic data, replacing manual, paper-based processes.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Authentication", "Responsive Web App"],
    results: [
      "Ongoing build with the school, moving operations online.",
      "Public website live with the school's programme and information architecture.",
      "Student/parent access and enquiry workflows in place.",
    ],
    nextSlug: "phytoai",
    nextTitle: "PhytoAI — AI-Powered Plant Intelligence Platform",
  },
  phytoai: {
    slug: "phytoai",
    url: "https://www.phytoai.site/",
    tabLabel: "• PRODUCT 03 — PHYTOAI",
    title: "PhytoAI — AI-Powered Plant Intelligence Platform",
    category: "AI & Botany",
    subtitle: "Combining botany and artificial intelligence for AI-assisted plant identification.",
    date: "Live / Experimental",
    role: "Developer & Product Designer",
    timeline: "AI Project",
    team: "Solo Project",
    client: "PhytoAI — Self-initiated",
    imageSrc: "/images/phytoai.png",
    imageAlt: "PhytoAI plant identification interface",
    heroMetrics: [
      { value: "AI", label: "Plant Identification", color: "blue" },
      { value: "CV", label: "Vision Models", color: "purple" },
      { value: "Beta", label: "Experimental", color: "mint" },
    ],
    overview:
      "PhytoAI is a project combining an interest in botany with artificial intelligence. The platform is designed around AI-assisted plant identification and botanical information, exploring how computer vision can make botanical knowledge more accessible.",
    problem:
      "Identifying plants typically requires specialist knowledge or digging through scattered sources. PhytoAI explores how AI and computer vision can make that knowledge instant and accessible.",
    designDecisions: [
      {
        title: "AI-Assisted Plant Identification",
        desc: "Users identify plants from images, with computer vision doing the heavy lifting.",
      },
      {
        title: "Botanical Information Layer",
        desc: "Each identification is paired with useful botanical information to make the result genuinely educational.",
      },
      {
        title: "Accessible, Exploratory UX",
        desc: "A clean interface that makes botanical knowledge feel approachable rather than academic.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "AI / Computer Vision", "Botanical Data"],
    results: [
      "Live / experimental platform exploring AI and botany.",
      "Computer vision applied to real plant identification.",
      "A foundation for making botanical knowledge more accessible.",
    ],
    nextSlug: "invoicefeecalc",
    nextTitle: "InvoiceFeeCalc — Payment Fee & Invoice Calculator",
  },
  invoicefeecalc: {
    slug: "invoicefeecalc",
    url: "https://invoicefeecalc.com/",
    tabLabel: "• PRODUCT 04 — INVOICEFEECALC",
    title: "InvoiceFeeCalc — Payment Fee & Invoice Calculator",
    category: "Fintech Utility",
    subtitle: "Understanding payment-processing costs — and your real payout — before sending an invoice.",
    date: "Live",
    role: "Developer & Product Designer",
    timeline: "Free Utility",
    team: "Solo Project",
    client: "InvoiceFeeCalc — Self-initiated",
    imageSrc: "/images/invoice.png",
    imageAlt: "InvoiceFeeCalc payment fee and invoice calculator",
    heroMetrics: [
      { value: "4", label: "Payment Gateways", color: "blue" },
      { value: "2-Way", label: "Calculation", color: "purple" },
      { value: "Free", label: "To Use", color: "mint" },
    ],
    overview:
      "InvoiceFeeCalc is a free financial utility built for freelancers, SaaS founders, agencies, creators, and businesses that need to understand payment-processing costs before sending an invoice.",
    problem:
      "Freelancers and businesses often only discover payment-processing costs after the money arrives, making it hard to price invoices correctly across different gateways and regions.",
    designDecisions: [
      {
        title: "Multi-Gateway Fee Engine",
        desc: "Accurate fee logic for Stripe, PayPal, Square, and Lemon Squeezy, including regional variations.",
      },
      {
        title: "Reverse Calculation",
        desc: "Enter the amount you want to receive and see exactly how much to invoice after fees.",
      },
      {
        title: "Real-Time Comparison",
        desc: "Compare net payouts across gateways side by side, before a single invoice is sent.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Payment Gateway APIs", "Real-time Calculations"],
    results: [
      "Live, free-to-use financial utility.",
      "Instant net-payout clarity before invoicing.",
      "Side-by-side gateway comparison in one place.",
    ],
    nextSlug: "devance-creator",
    nextTitle: "Devance Creator — Creator Profile & Link Platform",
  },
  "devance-creator": {
    slug: "devance-creator",
    url: "https://creator.devance.in/",
    tabLabel: "• PRODUCT 05 — DEVANCE CREATOR",
    title: "Devance Creator — Creator Profile & Link Platform",
    category: "Creator Tools",
    subtitle: "Bringing a creator's links, identity, and online presence together in one place.",
    date: "Live",
    role: "Product Designer & Developer",
    timeline: "Web Platform",
    team: "Solo Project",
    client: "Devance Creator — Self-initiated",
    imageSrc: "/images/creatoe.png",
    imageAlt: "Devance Creator profile and links platform",
    heroMetrics: [
      { value: "1", label: "Unified Profile", color: "blue" },
      { value: "All", label: "Key Links", color: "purple" },
      { value: "Live", label: "Product", color: "mint" },
    ],
    overview:
      "Devance Creator is a creator-focused web platform designed to bring a creator's important links, identity, and online presence together in one place, rather than forcing audiences to navigate across multiple platforms.",
    problem:
      "Creators are spread across platforms, forcing audiences to hunt for links and identities in too many places. Devance Creator centralises that presence into one clean destination.",
    designDecisions: [
      {
        title: "Unified Creator Profiles",
        desc: "Identity, links, and online presence brought together in a single, branded profile.",
      },
      {
        title: "Simple Link Management",
        desc: "Creators curate and order their important links without fighting the interface.",
      },
      {
        title: "Responsive, Clean Frontend",
        desc: "A fast, responsive experience so profiles look right on every device.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Responsive UI"],
    results: [
      "Live platform for creators.",
      "A centralised presence instead of scattered links.",
      "Simple, fast creator profiles.",
    ],
    nextSlug: "spampilot",
    nextTitle: "SpamPilot — Email Deliverability Monitoring Platform",
  },
};

export async function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies[slug];
  if (!project) return {};

  return {
    title: `${project.title} — Case Study by Sumesh`,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.subtitle,
      url: `https://sumeshbuilds.me/work/${slug}`,
      images: [{ url: project.imageSrc }],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = caseStudies[slug];

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <SiteNav />

      <main className="mx-auto w-full max-w-5xl px-3 sm:px-4 py-8 sm:py-16 md:py-20">
        {/* Back button */}
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/80 px-3.5 py-1.5 font-mono text-xs font-bold text-zinc-800 shadow-sm transition-all hover:scale-105 hover:bg-white dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-200"
        >
          <ArrowLeft size={13} weight="bold" />
          <span>ALL CASE STUDIES</span>
        </Link>

        {/* Case Study Header Card */}
        <article className="relative mt-6 sm:mt-8 rounded-2xl sm:rounded-3xl border-2 border-[#DFD8C9] bg-[#F7F3EB] p-4 sm:p-8 md:p-12 shadow-xl dark:border-zinc-700/80 dark:bg-[#161822]">
          <WashiTape color="yellow" rotate={-1.5} width="w-20 sm:w-28" position="top-center" />

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#FFE873] px-2.5 py-0.5 font-mono text-[11px] sm:text-xs font-bold uppercase text-amber-950 dark:bg-amber-400 dark:text-zinc-950">
              {project.category}
            </span>
            <span className="font-mono text-xs text-zinc-500">• {project.date}</span>
          </div>

          <h1 className="mt-3 sm:mt-4 font-pixel text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
            {project.title}
          </h1>

          <p className="mt-3 sm:mt-4 max-w-3xl text-base sm:text-xl leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.subtitle}
          </p>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 sm:mt-6 inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-md transition-transform hover:scale-105 active:scale-95 dark:bg-amber-400 dark:text-zinc-950"
          >
            <span>VISIT LIVE SITE</span>
            <ArrowUpRight size={15} weight="bold" />
          </a>

          {/* Project Meta Bar */}
          <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-4 border-t border-b border-black/10 py-4 sm:py-6 sm:grid-cols-4 dark:border-white/10">
            <div>
              <p className="font-mono text-[9px] sm:text-[10px] uppercase text-zinc-500">ROLE</p>
              <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-100">{project.role}</p>
            </div>
            <div>
              <p className="font-mono text-[9px] sm:text-[10px] uppercase text-zinc-500">TIMELINE</p>
              <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-100">{project.timeline}</p>
            </div>
            <div>
              <p className="font-mono text-[9px] sm:text-[10px] uppercase text-zinc-500">TEAM</p>
              <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-100">{project.team}</p>
            </div>
            <div>
              <p className="font-mono text-[9px] sm:text-[10px] uppercase text-zinc-500">CLIENT / ORG</p>
              <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-100">{project.client}</p>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative mt-6 sm:mt-8 aspect-[16/9] w-full overflow-hidden rounded-xl sm:rounded-2xl border border-black/10 bg-zinc-900 shadow-lg">
            <Image
              src={project.imageSrc}
              alt={project.imageAlt}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Metrics Badges */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-2.5 sm:gap-4 sm:grid-cols-3">
            {project.heroMetrics.map((m, idx) => (
              <div
                key={idx}
                className="rounded-xl sm:rounded-2xl border border-black/10 bg-white/90 p-3.5 sm:p-5 text-center shadow-sm dark:border-white/10 dark:bg-zinc-800/90"
              >
                <p className="font-pixel text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50">
                  {m.value}
                </p>
                <p className="mt-0.5 sm:mt-1 font-mono text-[10px] sm:text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          {/* Overview & Problem */}
          <div className="mt-8 sm:mt-12 space-y-6 sm:space-y-8">
            <div>
              <h2 className="font-pixel text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                OVERVIEW
              </h2>
              <p className="mt-2 sm:mt-3 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                {project.overview}
              </p>
            </div>

            <div>
              <h2 className="font-pixel text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                THE PROBLEM
              </h2>
              <p className="mt-2 sm:mt-3 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                {project.problem}
              </p>
            </div>
          </div>

          {/* Key Design Decisions */}
          <div className="mt-8 sm:mt-12">
            <h2 className="font-pixel text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50">
              KEY DESIGN & ENGINEERING DECISIONS
            </h2>
            <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
              {project.designDecisions.map((decision, idx) => (
                <div
                  key={idx}
                  className="rounded-xl sm:rounded-2xl border border-black/10 bg-white/80 p-4 sm:p-6 shadow-sm dark:border-white/10 dark:bg-zinc-800/80"
                >
                  <h3 className="font-pixel text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    0{idx + 1}. {decision.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {decision.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mt-8 sm:mt-12">
            <h2 className="font-pixel text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50">
              TECH STACK & TOOLS
            </h2>
            <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-black/10 bg-white px-3 py-1 font-mono text-[11px] sm:text-xs font-bold text-zinc-800 shadow-sm dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Impact & Results */}
          <div className="mt-8 sm:mt-12">
            <h2 className="font-pixel text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50">
              IMPACT & RESULTS
            </h2>
            <ul className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3">
              {project.results.map((r, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-base text-zinc-700 dark:text-zinc-300">
                  <Sparkle size={18} weight="fill" className="mt-0.5 text-amber-500 shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Next Project Link */}
          {project.nextSlug && (
            <div className="mt-10 sm:mt-14 border-t border-black/10 pt-6 sm:pt-8 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="font-mono text-[10px] sm:text-xs uppercase text-zinc-500">NEXT CASE STUDY</span>
              <Link
                href={`/work/${project.nextSlug}`}
                className="inline-flex items-center gap-1.5 font-pixel text-sm sm:text-base font-bold text-zinc-950 hover:text-amber-600 dark:text-zinc-100 dark:hover:text-amber-400 transition-colors"
              >
                <span>{project.nextTitle}</span>
                <ArrowUpRight size={15} weight="bold" />
              </Link>
            </div>
          )}
        </article>
      </main>
    </div>
  );
}
