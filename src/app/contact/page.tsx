import type { Metadata } from "next";
import { SiteNav } from "../components/SiteNav";
import { InteractiveContact } from "../components/InteractiveContact";
import { StickyNote } from "../components/StickyNote";
import { WashiTape } from "../components/WashiTape";

export const metadata: Metadata = {
  title: "Contact & Booking — Sumesh | Design Engineer",
  description:
    "Get in touch with Sumesh for design engineering projects, design systems consulting, and full-time senior roles.",
  openGraph: {
    title: "Contact Sumesh — Design Engineer",
    description: "Got a project or problem? Let's build something exceptional together.",
    url: "https://sumeshbuilds.me/contact",
  },
};

const faqs = [
  {
    q: "What types of projects do you take on?",
    a: "I specialize in end-to-end design and frontend builds: high-conversion marketing sites, complex web applications, design systems (tokens + accessible component libraries), and micro-apps.",
  },
  {
    q: "What is your typical turnaround timeline?",
    a: "Marketing sites and portfolios usually take 2–4 weeks from initial kickoff to deployment. Full product design systems and complex web apps range from 6–12 weeks.",
  },
  {
    q: "Do you collaborate with existing engineering teams?",
    a: "Yes! I frequently join teams as a specialized design engineering consultant, building clean component libraries and motion architectures directly in your GitHub repo.",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <SiteNav />

      <main className="mx-auto w-full max-w-6xl px-4 py-12 md:py-20">
        {/* Interactive Contact & Smiley Section */}
        <InteractiveContact />

        {/* Client FAQ Section */}
        <div className="mt-20 mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="font-pixel text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              FREQUENTLY ASKED
            </h2>
            <p className="mt-1 font-mono text-xs uppercase text-zinc-500">
              FAQ_INDEX.MD
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border-2 border-[#DFD8C9] bg-[#F7F3EB] p-6 shadow-sm dark:border-zinc-700/80 dark:bg-[#161822]"
              >
                <h3 className="font-pixel text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50">
                  {faq.q}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
