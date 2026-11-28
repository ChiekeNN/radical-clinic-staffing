"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import type { ProcessStep } from "@/content/types";
import { IconArrow } from "./Icons";

export function ProcessStepper({
  steps,
  tone = "light",
}: {
  steps: readonly ProcessStep[];
  tone?: "light" | "dark";
}) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const dark = tone === "dark";
  const current = steps[active]!;
  const progress = ((active + 1) / steps.length) * 100;

  return (
    <div className="mt-12">
      <div
        role="tablist"
        aria-label="Our process"
        className="relative grid gap-2 sm:grid-cols-5"
      >
        <div
          aria-hidden
          className={`absolute left-0 right-0 top-[1.15rem] hidden h-[2px] sm:block ${dark ? "bg-petri-800" : "bg-mist"}`}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-lime-acid via-cyan-dapi to-magenta-hot"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 0.84, 0.36, 1] }}
          />
        </div>

        {steps.map((s, i) => {
          const isActive = i === active;
          const isDone = i < active;
          return (
            <button
              key={s.id}
              role="tab"
              id={`step-tab-${s.id}`}
              aria-selected={isActive}
              aria-controls={`step-panel-${s.id}`}
              onClick={() => setActive(i)}
              className="group relative flex items-center gap-3 rounded-xl px-1 py-1 text-left sm:flex-col sm:items-start sm:gap-4"
            >
              <span
                className={[
                  "relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-mono text-[0.7rem] font-semibold transition-all duration-400",
                  isActive
                    ? "border-magenta-hot bg-magenta-hot text-white shadow-[0_0_0_6px_rgba(255,45,126,0.16)]"
                    : isDone
                      ? "border-lime-acid bg-lime-acid text-ink"
                      : dark
                        ? "border-petri-700 bg-petri-950 text-petri-300 group-hover:border-petri-400"
                        : "border-mist bg-surface text-slate-cool group-hover:border-petri-400",
                ].join(" ")}
              >
                {s.step}
              </span>
              <span
                className={[
                  "text-[0.95rem] font-semibold transition-colors duration-300 sm:text-[1.05rem]",
                  isActive
                    ? dark
                      ? "text-lime-acid"
                      : "text-petri-950"
                    : dark
                      ? "text-petri-200/70 group-hover:text-paper"
                      : "text-slate-cool group-hover:text-petri-900",
                ].join(" ")}
              >
                {s.title}
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            id={`step-panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`step-tab-${current.id}`}
            initial={{ opacity: 0, y: reduce ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -10 }}
            transition={{ duration: 0.36 }}
            className={[
              "rounded-[1.4rem] border p-7 md:p-9",
              dark
                ? "border-petri-800 bg-petri-900/60"
                : "border-mist bg-surface u-shadow-plate",
            ].join(" ")}
          >
            <div className="flex flex-wrap items-baseline gap-3">
              <span
                className={`font-mono text-[0.68rem] uppercase tracking-[0.2em] ${dark ? "text-lime-acid" : "text-magenta-deep"}`}
              >
                Step {current.step}
              </span>
              <h3
                className={`text-2xl md:text-3xl ${dark ? "text-paper" : "text-petri-950"}`}
              >
                {current.title}
              </h3>
            </div>
            <p
              className={`mt-4 max-w-2xl text-[1rem] leading-relaxed ${dark ? "text-petri-100/80" : "text-slate-cool"}`}
            >
              {current.body}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p
                className={[
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.8rem] font-semibold",
                  dark
                    ? "bg-lime-acid/12 text-lime-acid"
                    : "bg-petri-50 text-petri-800",
                ].join(" ")}
              >
                <span aria-hidden>◆</span>
                Deliverable: {current.deliverable}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActive((v) => Math.max(0, v - 1))}
                  disabled={active === 0}
                  aria-label="Previous step"
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors disabled:opacity-35 ${
                    dark
                      ? "border-petri-700 text-paper hover:border-lime-acid"
                      : "border-mist text-petri-900 hover:border-petri-500"
                  }`}
                >
                  <IconArrow className="h-4 w-4 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActive((v) => Math.min(steps.length - 1, v + 1))
                  }
                  disabled={active === steps.length - 1}
                  aria-label="Next step"
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors disabled:opacity-35 ${
                    dark
                      ? "border-petri-700 text-paper hover:border-lime-acid"
                      : "border-mist text-petri-900 hover:border-petri-500"
                  }`}
                >
                  <IconArrow className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}