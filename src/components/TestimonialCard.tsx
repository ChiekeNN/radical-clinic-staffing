import type { Testimonial } from "@/content/types";
import { IconQuote } from "./Icons";

export function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  const accents = [
    "text-lime-acid",
    "text-magenta-hot",
    "text-cyan-dapi",
    "text-amber-glow",
  ];
  const accent = accents[index % accents.length]!;

  return (
    <figure className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-petri-800 bg-petri-900/55 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-petri-600 hover:bg-petri-900/80">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-petri-500/10 blur-2xl transition-all duration-700 group-hover:bg-petri-400/20"
      />
      <IconQuote className={`h-7 w-7 shrink-0 ${accent} opacity-80`} />
      <blockquote className="relative mt-5 flex-1 text-[0.98rem] leading-relaxed text-petri-50/90">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="relative mt-7 flex items-center gap-3.5 border-t border-petri-800 pt-5">
        <span
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-petri-700 bg-petri-950 font-display text-[0.85rem] font-bold ${accent}`}
        >
          {testimonial.initials}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[0.9rem] font-semibold text-paper">
            {testimonial.name}
          </span>
          <span className="block truncate font-mono text-[0.68rem] text-petri-300">
            {testimonial.role}
            {testimonial.company ? ` · ${testimonial.company}` : ""}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}