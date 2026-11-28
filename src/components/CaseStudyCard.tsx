"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import type { CaseStudy } from "@/content/types";
import { IconArrow } from "./Icons";

const blocks = [
  { key: "problem", label: "Problem", color: "text-magenta-deep", dot: "bg-magenta-hot" },
  { key: "solution", label: "Solution", color: "text-petri-700", dot: "bg-cyan-dapi" },
  { key: "impact", label: "Impact", color: "text-lime-deep", dot: "bg-lime-acid" },
] as const;

export function CaseStudyCard({
  study,
  index,
}: {
  study: CaseStudy;
  index: number;
}) {
  const [open, setOpen] = useState(index === 0);
  const reduce = useReducedMotion();
  const panelId = `case-panel-${study.id}`;

  return (
    <article
      className={[
        "group relative overflow-hidden rounded-[1.4rem] border transition-all duration-500",
        open
          ? "border-petri-400 bg-surface shadow-[0_40px_80px_-50px_rgba(6,59,55,0.7)]"
          : "border-mist bg-surface/80 hover:border-petri-300",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-start gap-5 p-6 text-left md:p-8"
      >
        <span
          className={[
            "mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-[0.72rem] font-bold transition-colors duration-400",
            open
              ? "bg-petri-900 text-lime-acid"
              : "bg-paper text-petri-700 group-hover:bg-petri-100",
          ].join(" ")}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-petri-50 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-petri-700">
              {study.tag}
            </span>
            {study.metric && (
              <span className="font-mono text-[0.72rem] font-semibold text-magenta-deep">
                {study.metric} · {study.metricLabel}
              </span>
            )}
          </span>
          <h3 className="mt-3 text-xl leading-snug text-petri-950 md:text-[1.6rem]">
            {study.title}
          </h3>
        </span>

        <span
          aria-hidden
          className={[
            "mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-400",
            open
              ? "rotate-90 border-magenta-hot bg-magenta-hot text-white"
              : "border-mist text-petri-700 group-hover:border-petri-400",
          ].join(" ")}
        >
          <IconArrow className="h-4 w-4" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.42, ease: [0.16, 0.84, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 border-t border-mist px-6 py-7 md:grid-cols-3 md:px-8">
              {blocks.map((b) => (
                <div key={b.key}>
                  <p
                    className={`flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.2em] ${b.color}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${b.dot}`} />
                    {b.label}
                  </p>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-slate-cool">
                    {study[b.key]}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}