import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/primitives/SectionHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { DEITimeline } from "@/components/DEITimeline";
import { MoleculeField } from "@/components/MoleculeField";
import { ButtonLink } from "@/components/primitives/Button";
import { IconCheck } from "@/components/Icons";
import { dei } from "@/content/dei";
import { siteConfig } from "@/content/siteConfig";
import { accentHex, accentTextOnLight } from "@/lib/accents";

export const metadata: Metadata = {
  title: "Quality First. Bias Never. — DEI",
  description:
    "The best science comes from varied minds. See how diversity, equity and inclusion are built into every search we run — from data audits to structured interview frameworks.",
  alternates: { canonical: "/diversity-equity-and-inclusion" },
  openGraph: {
    title: `Quality First. Bias Never. — ${siteConfig.name}`,
    description: dei.hero.lede,
    url: "/diversity-equity-and-inclusion",
  },
};

export default function DeiPage() {
  return (
    <>
      <Hero
        eyebrow={dei.hero.eyebrow}
        headline={[dei.hero.h1]}
        lede={dei.hero.lede}
        primary={{ label: "Start with an audit", href: "/contact-us" }}
        secondary={{ label: "Our services", href: "/clients" }}
        image={dei.hero.image}
      />

      {/* --------------------------------- Stats --------------------------------- */}
      <Section tone="paper" id="state-of-play">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-wells opacity-[0.13]"
        />
        <div className="u-wrap relative">
          <SectionHeading
            eyebrow={dei.stats.eyebrow}
            title={dei.stats.headline}
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {dei.stats.items.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-[1.4rem] border border-mist bg-surface p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_36px_70px_-45px_rgba(6,59,55,0.6)]">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1"
                    style={{ backgroundColor: accentHex[s.accent] }}
                  />
                  <p
                    className="font-display text-[clamp(3rem,7vw,4.4rem)] font-bold leading-none"
                    style={{ color: accentHex[s.accent] }}
                  >
                    {s.value}
                  </p>
                  <p className="mt-3 font-display text-[1.05rem] font-semibold text-petri-950">
                    {s.label}
                  </p>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-slate-cool">
                    {s.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ------------------------------ Definitions ------------------------------ */}
      <Section tone="light" id="definitions">
        <div className="u-wrap relative">
          <SectionHeading
            eyebrow={dei.definitions.eyebrow}
            title={dei.definitions.headline}
            body={dei.definitions.body}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {dei.definitions.cards.map((c, i) => (
              <Reveal key={c.letter} delay={i * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-mist bg-paper p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-petri-300 hover:bg-surface">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -bottom-10 -right-6 font-display text-[9rem] font-bold leading-none opacity-[0.08] transition-transform duration-700 group-hover:scale-110"
                    style={{ color: accentHex[c.accent] }}
                  >
                    {c.letter}
                  </span>
                  <span
                    className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl font-display text-xl font-bold text-petri-950"
                    style={{ backgroundColor: accentHex[c.accent] }}
                  >
                    {c.letter}
                  </span>
                  <h3 className="relative mt-5 text-2xl text-petri-950">
                    {c.word}
                  </h3>
                  <p
                    className={`relative mt-1.5 font-mono text-[0.72rem] uppercase tracking-[0.14em] ${accentTextOnLight[c.accent]}`}
                  >
                    {c.metaphor}
                  </p>
                  <p className="relative mt-4 text-[0.93rem] leading-relaxed text-slate-cool">
                    {c.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ------------------------------- Why it matters --------------------------- */}
      <section className="relative isolate overflow-hidden bg-petri-950 py-20 text-paper md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-mesh opacity-20 u-drift"
        />
        <MoleculeField count={20} seed={41} opacity={0.4} />
        <div className="u-wrap relative">
          <SectionHeading
            tone="dark"
            eyebrow={dei.why.eyebrow}
            title={dei.why.headline}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {dei.why.cards.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.07} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-[1.4rem] border border-petri-800 bg-petri-900/45 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-petri-600 hover:bg-petri-900/75">
                  <div className="flex items-start justify-between gap-5">
                    <h3 className="text-xl text-paper md:text-2xl">{c.title}</h3>
                    <span
                      className="shrink-0 font-display text-2xl font-bold"
                      style={{ color: accentHex[c.accent] }}
                    >
                      {c.stat}
                    </span>
                  </div>
                  <p className="mt-4 text-[0.93rem] leading-relaxed text-petri-100/75">
                    {c.body}
                  </p>
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-0 h-[3px] w-0 transition-all duration-700 group-hover:w-full"
                    style={{ backgroundColor: accentHex[c.accent] }}
                  />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------- What we do ------------------------------ */}
      <Section tone="paper" id="what-we-do">
        <div className="u-wrap relative">
          <SectionHeading
            eyebrow={dei.whatWeDo.eyebrow}
            title={dei.whatWeDo.headline}
            body={dei.whatWeDo.body}
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[dei.whatWeDo.foundation, dei.whatWeDo.scaling].map((track, ti) => (
              <Reveal key={track.title} delay={ti * 0.1} className="h-full">
                <div className="h-full rounded-[1.5rem] border border-mist bg-surface p-7 md:p-8">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg font-mono text-[0.7rem] font-bold ${
                        ti === 0
                          ? "bg-lime-acid text-ink"
                          : "bg-magenta-hot text-white"
                      }`}
                    >
                      {ti === 0 ? "A" : "B"}
                    </span>
                    <h3 className="text-xl text-petri-950 md:text-2xl">
                      {track.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-slate-cool">
                    {track.intro}
                  </p>
                  <ol className="mt-7 space-y-5">
                    {track.items.map((item, i) => (
                      <li key={item.title} className="flex gap-4">
                        <span
                          className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[0.65rem] font-bold ${
                            ti === 0
                              ? "border-lime-deep/50 text-lime-deep"
                              : "border-magenta-hot/50 text-magenta-deep"
                          }`}
                        >
                          {i + 1}
                        </span>
                        <span>
                          <span className="block text-[0.95rem] font-semibold text-petri-950">
                            {item.title}
                          </span>
                          <span className="mt-1 block text-[0.87rem] leading-relaxed text-slate-cool">
                            {item.body}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* --------------------------------- Journey -------------------------------- */}
      <section className="relative isolate overflow-hidden bg-petri-900 py-20 text-paper md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-mesh opacity-[0.18] u-drift"
        />
        <MoleculeField count={14} seed={53} opacity={0.3} />
        <div className="u-wrap relative">
          <SectionHeading
            tone="dark"
            eyebrow={dei.journey.eyebrow}
            title={dei.journey.headline}
            body={dei.journey.body}
          />
          <DEITimeline steps={dei.journey.steps} />
        </div>
      </section>

      {/* ------------------------------- Commitment ------------------------------- */}
      <Section tone="light" id="commitment">
        <div className="u-wrap relative">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.6rem] border border-petri-800 bg-petri-950 p-8 text-paper md:p-14">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 u-mesh opacity-25 u-drift"
              />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <p className="u-eyebrow text-lime-acid">
                    {dei.commitment.eyebrow}
                  </p>
                  <h2 className="mt-4 max-w-2xl text-[clamp(1.7rem,3.6vw,2.6rem)] leading-[1.1]">
                    {dei.commitment.headline}
                  </h2>
                  <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-petri-100/80">
                    {dei.commitment.body}
                  </p>
                </div>
                <ul className="space-y-2.5">
                  {[
                    "Quarterly slate reporting",
                    "Progression by stage",
                    "12-month retention by cohort",
                  ].map((x) => (
                    <li
                      key={x}
                      className="flex items-center gap-2.5 rounded-full border border-petri-700 px-4 py-2 text-[0.85rem] text-petri-100"
                    >
                      <IconCheck className="h-4 w-4 text-lime-acid" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {dei.ctas.map((panel, i) => (
              <Reveal key={panel.id} delay={i * 0.09} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-mist bg-paper p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-petri-300 hover:bg-surface">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1"
                    style={{ backgroundColor: accentHex[panel.accent] }}
                  />
                  <h3 className="text-2xl text-petri-950">{panel.title}</h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-slate-cool">
                    {panel.body}
                  </p>
                  <ButtonLink
                    href={panel.cta.href}
                    variant="dark"
                    size="lg"
                    withArrow
                    className="mt-7 self-start"
                  >
                    {panel.cta.label}
                  </ButtonLink>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}