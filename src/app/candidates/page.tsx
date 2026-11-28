import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/primitives/SectionHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { SubmissionForm } from "@/components/forms/SubmissionForm";
import { MoleculeField } from "@/components/MoleculeField";
import { CTASection } from "@/components/CTASection";
import { iconMap, IconCheck } from "@/components/Icons";
import { candidates } from "@/content/candidates";
import { siteConfig } from "@/content/siteConfig";

export const metadata: Metadata = {
  title: "Candidates — Life Sciences professionals who aren't looking",
  description:
    "Interview prep, offer negotiation and onboarding support for Life Sciences professionals. Register with a 20,000-strong network — your CV is never shared without your yes.",
  alternates: { canonical: "/candidates" },
  openGraph: {
    title: `For Candidates — ${siteConfig.name}`,
    description: candidates.hero.lede,
    url: "/candidates",
  },
};

export default function CandidatesPage() {
  return (
    <>
      <Hero
        eyebrow={candidates.hero.eyebrow}
        headline={candidates.hero.headline}
        lede={candidates.hero.lede}
        primary={candidates.hero.primaryCta}
        secondary={candidates.hero.secondaryCta}
        image={candidates.hero.image}
      >
        <Reveal delay={0.3}>
          <ul className="mt-12 grid gap-3 sm:grid-cols-3">
            {candidates.hero.promises.map((p) => (
              <li
                key={p}
                className="flex items-start gap-2.5 rounded-2xl border border-petri-800 bg-petri-900/45 px-5 py-4 text-[0.87rem] leading-relaxed text-petri-100/85"
              >
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-lime-acid" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </Hero>

      {/* ------------------------------ Review flag ------------------------------ */}
      <div className="border-b border-amber-glow/40 bg-amber-glow/12">
        <div className="u-wrap flex flex-wrap items-center gap-3 py-3">
          <span className="rounded-full bg-amber-glow px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.16em] text-ink">
            Draft
          </span>
          <p className="text-[0.82rem] font-medium text-[#7a4a00]">
            {candidates.reviewFlag}
          </p>
        </div>
      </div>

      {/* ------------------------------ How we work ------------------------------ */}
      <Section tone="paper" id="how">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-wells opacity-[0.12]"
        />
        <div className="u-wrap relative">
          <SectionHeading
            eyebrow={candidates.how.eyebrow}
            title={candidates.how.headline}
            body={candidates.how.body}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {candidates.how.stages.map((stage, i) => {
              const Icon = iconMap[stage.icon];
              const accents = [
                "lime",
                "magenta",
                "cyan",
                "amber",
                "lime",
              ] as const;
              const accent = accents[i % accents.length]!;
              const hex = {
                lime: "#c8f531",
                magenta: "#ff2d7e",
                cyan: "#14d6f0",
                amber: "#ffb627",
              }[accent];
              return (
                <Reveal key={stage.id} delay={i * 0.06} className="h-full">
                  <article className="group relative flex h-full flex-col rounded-[1.4rem] border border-mist bg-surface p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-petri-300 hover:shadow-[0_36px_70px_-45px_rgba(6,59,55,0.6)]">
                    <div className="flex items-center justify-between">
                      <span
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-petri-950 transition-transform duration-500 group-hover:rotate-6"
                        style={{ color: hex }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[0.7rem] tracking-[0.2em] text-slate-cool/70">
                        {stage.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl text-petri-950">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-[0.92rem] leading-relaxed text-slate-cool">
                      {stage.body}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ------------------------------ Disciplines ------------------------------ */}
      <section className="relative isolate overflow-hidden bg-petri-950 py-20 text-paper md:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-mesh opacity-[0.18] u-drift"
        />
        <MoleculeField count={18} seed={73} opacity={0.4} />
        <div className="u-wrap relative">
          <SectionHeading
            tone="dark"
            eyebrow={candidates.disciplines.eyebrow}
            title={candidates.disciplines.headline}
          />
          <div className="mt-10 flex flex-wrap gap-2.5">
            {candidates.disciplines.items.map((d, i) => (
              <Reveal key={d} delay={Math.min(i * 0.03, 0.3)}>
                <span className="inline-flex items-center gap-2 rounded-full border border-petri-700 bg-petri-900/50 px-4 py-2 text-[0.85rem] text-petri-100 transition-all duration-400 hover:-translate-y-0.5 hover:border-lime-acid hover:text-lime-acid">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-magenta-hot"
                  />
                  {d}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------- Register ------------------------------- */}
      <Section tone="light" id="register">
        <div className="u-wrap relative">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <SectionHeading
                eyebrow={candidates.form.eyebrow}
                title={candidates.form.headline}
                body={candidates.form.body}
              />
              <div className="mt-8 space-y-3">
                {candidates.hero.promises.map((p) => (
                  <p
                    key={p}
                    className="flex items-start gap-3 rounded-xl border border-mist bg-paper px-5 py-3.5 text-[0.88rem] leading-relaxed text-petri-900"
                  >
                    <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-lime-deep" />
                    {p}
                  </p>
                ))}
              </div>
              <p className="mt-8 font-mono text-[0.72rem] leading-relaxed text-slate-cool">
                Prefer to talk first? Call{" "}
                <a
                  href={siteConfig.contact.phoneHref}
                  className="text-petri-800 underline underline-offset-4 hover:text-magenta-deep"
                >
                  {siteConfig.contact.phone}
                </a>{" "}
                — {siteConfig.contact.hours}.
              </p>
            </div>

            <Reveal delay={0.12}>
              <div className="rounded-[1.6rem] border border-mist bg-surface p-7 u-shadow-plate md:p-9">
                <SubmissionForm
                  variant="candidate"
                  copy={{
                    consentLabel: candidates.form.consentLabel,
                    successTitle: candidates.form.successTitle,
                    successBody: candidates.form.successBody,
                    expertiseOptions: candidates.form.expertiseOptions,
                  }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <CTASection
        eyebrow="For hiring teams"
        headline="Hiring rather than looking?"
        body="We run the same method from the other side of the table — passive sourcing, no job boards, and a shortlist that makes you rethink the role."
        primary={{ label: "See our services", href: "/clients" }}
        secondary={{ label: "Talk to us", href: "/contact-us" }}
      />
    </>
  );
}