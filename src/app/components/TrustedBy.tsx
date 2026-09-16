"use client";

import React from "react";

const clients = [
  { name: "Oracle Cloud", color: "bg-[#FEF08A] text-amber-950 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700/60" },
  { name: "Linux", color: "bg-[#FECDD3] text-rose-950 border-rose-300 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-700/60" },
  { name: "Vercel", color: "bg-[#BAE6FD] text-sky-950 border-sky-300 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-700/60" },
  { name: "Cloudflare", color: "bg-[#BBF7D0] text-emerald-950 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-700/60" },
  { name: "n8n", color: "bg-[#FED7AA] text-orange-950 border-orange-300 dark:bg-orange-950/60 dark:text-orange-200 dark:border-orange-700/60" },
  { name: "RAG", color: "bg-[#DDD6FE] text-purple-950 border-purple-300 dark:bg-purple-950/60 dark:text-purple-200 dark:border-purple-700/60" },
  { name: "Razorpay", color: "bg-[#E0F2FE] text-blue-950 border-blue-300 dark:bg-blue-950/60 dark:text-blue-200 dark:border-blue-700/60" },
  { name: "Ai harness", color: "bg-[#F3E8FF] text-violet-950 border-violet-300 dark:bg-violet-950/60 dark:text-violet-200 dark:border-violet-700/60" },
];

export function TrustedBy() {
  return (
    <section className="py-8 sm:py-12 md:py-16">
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-4 text-center">
        {/* Handwritten Header with Dotted Connector */}
        <div className="inline-flex items-center gap-2 sm:gap-3">
          <span className="hidden sm:inline-block h-px w-8 sm:w-12 border-t-2 border-dashed border-zinc-400 dark:border-zinc-600" />
          <p className="font-handwritten text-xl sm:text-2xl md:text-3xl font-bold text-zinc-700 dark:text-zinc-300">
            Technologies i work with & love it
          </p>
          <span className="hidden sm:inline-block h-px w-8 sm:w-12 border-t-2 border-dashed border-zinc-400 dark:border-zinc-600" />
        </div>

        {/* Client Pills Matrix */}
        <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4">
          {clients.map((client, idx) => (
            <div
              key={client.name}
              className={`rounded-full border px-3.5 py-1.5 sm:px-5 sm:py-2 font-mono text-[11px] sm:text-xs md:text-sm font-bold shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:scale-105 cursor-default select-none ${client.color}`}
              style={{
                transform: `rotate(${idx % 2 === 0 ? -1 : 1}deg)`,
              }}
            >
              {client.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
