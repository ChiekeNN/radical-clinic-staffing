import { iconMap } from "./Icons";
import { accentBg, accentSoftBg, accentTextOnLight } from "@/lib/accents";
import { IconCheck } from "./Icons";
import { ButtonLink } from "./primitives/Button";
import type { Service } from "@/content/types";

export function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const Icon = iconMap[service.icon];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-mist bg-surface p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-petri-300 hover:shadow-[0_36px_70px_-42px_rgba(6,59,55,0.65)] md:p-8">
      <span
        aria-hidden
        className={`absolute inset-x-0 top-0 h-1 ${accentBg[service.accent]} origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100`}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-petri-100/50 blur-2xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-0"
      />

      <div className="relative flex items-start justify-between gap-4">
        <span
          className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${accentSoftBg[service.accent]} ${accentTextOnLight[service.accent]} transition-transform duration-500 group-hover:scale-110`}
        >
          <Icon className="h-6 w-6" />
        </span>
        <span className="font-mono text-[0.68rem] tracking-[0.2em] text-slate-cool/70">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="relative mt-6 text-2xl leading-tight text-petri-950">
        {service.name}
      </h3>
      <p
        className={`relative mt-1.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] ${accentTextOnLight[service.accent]}`}
      >
        {service.kicker}
      </p>
      <p className="relative mt-4 text-[0.94rem] leading-relaxed text-slate-cool">
        {service.summary}
      </p>

      <ul className="relative mt-6 space-y-2.5">
        {service.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2.5 text-[0.88rem] text-petri-900">
            <IconCheck
              className={`mt-0.5 h-4 w-4 shrink-0 ${accentTextOnLight[service.accent]}`}
            />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-7">
        <p className="rounded-xl bg-paper px-4 py-3 text-[0.8rem] leading-relaxed text-slate-cool">
          <span className="font-semibold text-petri-900">Best for: </span>
          {service.bestFor}
        </p>
        <ButtonLink
          href="/contact-us"
          variant="ghost"
          size="sm"
          withArrow
          className="mt-4 !px-0"
        >
          Discuss this
        </ButtonLink>
      </div>
    </article>
  );
}