import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/primitives/SectionHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { ProcessStepper } from "@/components/ProcessStepper";
import { Accordion } from "@/components/Accordion";
import { CTASection } from "@/components/CTASection";
import { MoleculeField } from "@/components/MoleculeField";
import { IconCheck } from "@/components/Icons";
import { services } from "@/content/services";
import { siteConfig } from "@/content/siteConfig";

export const metadata: Metadata = {
  title: "Services — retained search, contingent search & hiring toolkits",
  description:
    "Retained and contingent search for biotech start-ups, plus hiring toolkits and ATS coordination. We run scheduling, feedback, debrief facilitation and candidate management end to end.",
  alternates: { canonical: "/clients" },
  openGraph: {
    title: `Services — ${siteConfig.name}`,
    description: services.hero.lede,
    url: "/clients",
  },
};

const coordination = [
  "Interview scheduling and calendar wrangling",
  "Panel prep packs sent before every conversation",
  "Feedback collected within 48 hours, chased if not",
  "Debrief facilitation with anchored scorecards",
  "Candidate management through offer and notice period",
  "Pipeline dashboards you can show your board",
];

export default function ServicesPage() {
  return (
    <>
      <Hero
        eyebrow={services.hero.eyebrow}
        headline={services.hero.headline}
        lede={services.hero.lede}
        primary={services.hero.primaryCta}
        secondary={services.hero.secondaryCta}
        image={services.hero.image}
      />

      {/* ------------------------------ Review flag ------------------------------ */}
      <div className="border-b border-amber-glow/40 bg-amber-glow/12">
        <div className="u-wrap flex flex-wrap items-center gap-3 py-3">
          <span className="rounded-full bg-amber-glow px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.16em] text-ink">
            Draft
          </span>
          <p className="text-[0.82rem] font-medium text-[#7a4a00]">
            {services.reviewFlag}
          </p>
        </div>
      </div>

      {/* -------------------------------- Services ------------------------------- */}
      <Section tone="paper" id="services">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-wells opacity-[0.12]"
        />
        <div className="u-wrap relative">
          <SectionHeading
            eyebrow="What we do"
            title="Four engagements. One method underneath all of them."
            body="Every engagement runs on passive sourcing and the same A–Z process. What changes is how much of it you want us to own."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.list.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.07} className="h-full">
                <ServiceCard service={s} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ------------------------------ Coordination ----------------------------- */}
      <section className="relative isolate overflow-hidden bg-petri-950 py-20 text-paper md:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-mesh opacity-20 u-drift"
        />
        <MoleculeField count={18} seed={61} opacity={0.4} />
        <div className="u-wrap relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <SectionHeading
            tone="dark"
            eyebrow="End-to-end coordination"
            title="We run the whole search, not just the shortlist."
            body="Most agencies stop at the CV drop. We coordinate every stage — scheduling, feedback, debrief facilitation and candidate management — because that's where offers are actually won and lost."
          />
          <Reveal delay={0.1}>
            <ul className="grid gap-3">
              {coordination.map((c) => (
                <li
                  key={c}
                  className="flex items-center gap-3 rounded-xl border border-petri-800 bg-petri-900/45 px-5 py-3.5 text-[0.92rem] text-petri-50 transition-all duration-400 hover:translate-x-1.5 hover:border-lime-acid/50"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime-acid/15 text-lime-acid">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------- Process ------------------------------- */}
      <Section tone="light" id="process">
        <div className="u-wrap relative">
          <SectionHeading
            eyebrow={services.process.eyebrow}
            title={services.process.headline}
            body={services.process.body}
          />
          <ProcessStepper steps={services.process.steps} />
        </div>
      </Section>

      {/* ----------------------------------- FAQ --------------------------------- */}
      <Section tone="paper" id="faq">
        <div className="u-wrap relative">
          <SectionHeading
            eyebrow={services.faq.eyebrow}
            title={services.faq.headline}
          />
          <Accordion items={services.faq.items} />
        </div>
      </Section>

      <CTASection
        eyebrow="Let's talk"
        headline={services.cta.headline}
        body={services.cta.body}
        primary={services.cta.primary}
        secondary={services.cta.secondary}
      />
    </>
  );
}