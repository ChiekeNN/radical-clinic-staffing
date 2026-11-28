"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import type { Faq } from "@/content/types";

export function Accordion({ items }: { items: readonly Faq[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const reduce = useReducedMotion();

  return (
    <div className="mt-10 divide-y divide-mist overflow-hidden rounded-[1.4rem] border border-mist bg-surface">
      {items.map((item) => {
        const isOpen = open === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-${item.id}`}
                className="group flex w-full items-center justify-between gap-5 px-6 py-5 text-left transition-colors duration-300 hover:bg-petri-50/70 md:px-8 md:py-6"
              >
                <span
                  className={`text-[1.05rem] font-semibold transition-colors duration-300 md:text-[1.18rem] ${
                    isOpen ? "text-petri-700" : "text-petri-950"
                  }`}
                >
                  {item.q}
                </span>
                <span
                  aria-hidden
                  className={[
                    "relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-400",
                    isOpen
                      ? "rotate-45 border-magenta-hot bg-magenta-hot text-white"
                      : "border-mist text-petri-700 group-hover:border-petri-400",
                  ].join(" ")}
                >
                  <span className="absolute h-[2px] w-3.5 rounded bg-current" />
                  <span className="absolute h-3.5 w-[2px] rounded bg-current" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: reduce ? 0 : 0.38,
                    ease: [0.16, 0.84, 0.36, 1],
                  }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl px-6 pb-6 text-[0.95rem] leading-relaxed text-slate-cool md:px-8 md:pb-8">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}