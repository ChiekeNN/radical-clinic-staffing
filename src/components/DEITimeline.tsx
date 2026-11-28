"use client";

import { motion, useReducedMotion } from "framer-motion";

type Step = {
  id: string;
  step: string;
  title: string;
  body: string;
};

export function DEITimeline({ steps }: { steps: readonly Step[] }) {
  const reduce = useReducedMotion();

  return (
    <ol className="relative mt-14 space-y-3">
      <span
        aria-hidden
        className="absolute left-[1.35rem] top-3 bottom-3 w-[2px] bg-gradient-to-b from-lime-acid via-cyan-dapi to-magenta-hot opacity-60 md:left-[1.6rem]"
      />
      {steps.map((s, i) => (
        <motion.li
          key={s.id}
          initial={{ opacity: 0, x: reduce ? 0 : -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{
            duration: reduce ? 0.2 : 0.6,
            delay: reduce ? 0 : i * 0.07,
            ease: [0.16, 0.84, 0.36, 1],
          }}
          className="group relative flex gap-5 md:gap-7"
        >
          <span className="relative z-10 mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-petri-800 bg-petri-950 font-mono text-[0.72rem] font-bold text-lime-acid transition-all duration-500 group-hover:border-lime-acid group-hover:shadow-[0_0_0_7px_rgba(200,245,49,0.12)] md:h-[3.2rem] md:w-[3.2rem]">
            {s.step}
          </span>
          <div className="flex-1 rounded-2xl border border-petri-800/70 bg-petri-900/40 p-6 transition-all duration-500 group-hover:border-petri-600 group-hover:bg-petri-900/70 md:p-7">
            <h3 className="text-xl text-paper md:text-[1.45rem]">{s.title}</h3>
            <p className="mt-2.5 max-w-2xl text-[0.94rem] leading-relaxed text-petri-100/75">
              {s.body}
            </p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}