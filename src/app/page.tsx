import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/primitives/SectionHeading";
import { Reveal, RevealGroup } from "@/components/primitives/Reveal";
import { StatCounter } from "@/components/primitives/StatCounter";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { SubmissionForm } from "@/components/forms/SubmissionForm";
import { MoleculeField } from "@/components/MoleculeField";
import { ButtonLink } from "@/components/primitives/Button";
import { iconMap, IconCheck, IconClose } from "@/components/Icons";
import { home } from "@/content/home";
import { services } from "@/content/services";
import { siteConfig } from "@/content/siteConfig";
import { getStats, getTestimonials } from "@/lib/data";
import { accentHex, accentText } from "@/lib/accents";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Life Sciences recruitment for biotech start-ups",
  description:
    "Passive candidate sourcing for biotech start-ups. No job boards, a 20,000+ KOL network, and an A–Z process built to find the brains behind your next breakthrough.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.name} — Life Sciences recruitment`,
    description: home.hero.lede,
    url: "/",
  },
};

export default async function HomePage() {
  const [stats, testimonials] = await Promise.all([
    getStats(),
    getTestimonials(),
  ]);

  return (
    <>
      <Hero
        eyebrow={home.hero.eyebrow}
        headline={home.hero.headline}
        lede={home.hero.lede}
        primary={home.hero.primaryCta}
        secondary={home.hero.secondaryCta}
        ticker={home.hero.ticker}
      >
        <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-3">
          {home.hero.proof.map((p) => (
            <div
              key={p.title}
              className="group relative overflow-hidden rounded-2xl border border-petri-800 bg-petri-900/45 p-5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-petri-600"
            >
              <span
                aria-hidden
                className="absolute left-0 top-0 h-full w-[3px]"
                style={{ backgroundColor: accentHex[p.accent] }}
              />
              <p
                className={`font-display text-[1.05rem] font-bold ${accentText[p.accent]}`}
              >
                {p.title}
              </p>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-petri-100/75">
                {p.body}
              </p>
            </div>
          ))}
        </RevealGroup>
      </Hero>

      {/* ---------------------------- Problem hook ---------------------------- */}
      <Section tone="paper" id="problem">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-wells opacity-[0.14]"
        />
        <div className="u-wrap relative">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow={home.problem.eyebrow}
                title={home.problem.headline}
              />
              <div className="mt-6 max-w-2xl space-y-4">
                {home.problem.body.map((p, i) => (
                  <Reveal key={p} delay={0.08 * i}>
                    <p className="text-[1.02rem] leading-relaxed text-slate-cool">
                      {p}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:mt-4">
              <Reveal className="h-full">
                <div className="h-full rounded-[1.4rem] border border-mist bg-surface/70 p-6">
                  <p className="u-eyebrow text-slate-cool">
                    {home.problem.oldWay.title}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {home.problem.oldWay.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[0.88rem] leading-relaxed text-slate-cool line-through decoration-danger/50"
                      >
                        <IconClose className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="h-full">
                <div className="relative h-full overflow-hidden rounded-[1.4rem] border border-petri-700 bg-petri-950 p-6 text-paper u-shadow-lift">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-lime-acid/20 blur-2xl"
                  />
                  <p className="u-eyebrow text-lime-acid">
                    {home.problem.newWay.title}
                  </p>
                  <ul className="relative mt-5 space-y-3">
                    {home.problem.newWay.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[0.88rem] leading-relaxed text-petri-50"
                      >
                        <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-lime-acid" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      {/* ------------------------------ Approach ------------------------------ */}
      <Section tone="light" id="approach">
        <div className="u-wrap relative">
          <SectionHeading
            eyebrow={home.approach.eyebrow}
            title={home.approach.headline}
            body={home.approach.body}
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {home.approach.pillars.map((pillar, i) => {
              const Icon = iconMap[pillar.icon];
              const accents = ["lime", "magenta", "cyan", "amber", "lime"] as const;
              const accent = accents[i % accents.length]!;
              return (
                <Reveal
                  key={pillar.id}
                  delay={i * 0.06}
                  className={
                    i === 0
                      ? "lg:col-span-2 lg:row-span-1"
                      : undefined
                  }
                >
                  <article className="group relative h-full overflow-hidden rounded-[1.4rem] border border-mist bg-paper p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-petri-300 hover:bg-surface hover:shadow-[0_36px_70px_-45px_rgba(6,59,55,0.6)]">
                    <span
                      aria-hidden
                      className="absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                      style={{ backgroundColor: `${accentHex[accent]}33` }}
                    />
                    <span
                      className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-petri-950 transition-transform duration-500 group-hover:rotate-6"
                      style={{ color: accentHex[accent] }}
                    >
                      <Icon className="h-5.5 w-5.5" />
                    </span>
                    <h3 className="relative mt-5 text-xl text-petri-950">
                      {pillar.title}
                    </h3>
                    <p className="relative mt-3 text-[0.93rem] leading-relaxed text-slate-cool">
                      {pillar.body}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ------------------------------ Stat band ----------------------------- */}
      <section className="relative isolate overflow-hidden bg-petri-950 py-20 text-paper md:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-mesh opacity-20 u-drift"
        />
        <MoleculeField count={20} seed={5} opacity={0.4} />
        <div aria-hidden className="pointer-events-none absolute inset-0 u-grain" />
        <div className="u-wrap relative">
          <Reveal>
            <p className="u-eyebrow text-lime-acid">By the numbers</p>
            <h2 className="mt-3 max-w-2xl text-[clamp(1.8rem,4vw,2.7rem)] leading-[1.08]">
              Evidence, not adjectives.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[1.4rem] border border-petri-800 bg-petri-800 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.07}>
                <div className="group h-full bg-petri-950 p-7 transition-colors duration-500 hover:bg-petri-900/70">
                  <p
                    className="font-display text-[clamp(2.4rem,5vw,3.4rem)] font-bold leading-none"
                    style={{ color: accentHex[s.accent] }}
                  >
                    <StatCounter
                      value={s.value}
                      prefix={s.prefix}
                      suffix={s.suffix}
                    />
                  </p>
                  <p className="mt-3 font-display text-[1.02rem] font-semibold text-paper">
                    {s.label}
                  </p>
                  <p className="mt-2.5 text-[0.85rem] leading-relaxed text-petri-200/70">
                    {s.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- Services preview -------------------------- */}
      <Section tone="paper" id="services">
        <div className="u-wrap relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow={home.servicesPreview.eyebrow}
              title={home.servicesPreview.headline}
              body={home.servicesPreview.body}
            />
            <Reveal delay={0.15}>
              <ButtonLink href="/clients" variant="dark" size="lg" withArrow>
                All services
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.list.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.07} className="h-full">
                <ServiceCard service={s} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ------------------------------ DEI teaser ---------------------------- */}
      <Section tone="light" id="dei">
        <div className="u-wrap relative">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
            <Reveal>
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-lime-acid/25 via-cyan-dapi/20 to-magenta-hot/25 blur-xl"
                />
                <Image
                  src="/images/dei-panel.jpg"
                  alt="Overhead view of six diverse hands reaching across a shared table with lab notebooks and a microplate"
                  width={860}
                  height={640}
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="relative h-[20rem] w-full rounded-[1.5rem] object-cover md:h-[26rem]"
                />
              </div>
            </Reveal>
            <div>
              <SectionHeading
                eyebrow={home.deiTeaser.eyebrow}
                title={home.deiTeaser.headline}
                body={home.deiTeaser.body}
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {home.deiTeaser.stats.map((s, i) => (
                  <Reveal key={s.label} delay={i * 0.08}>
                    <div className="rounded-2xl border border-mist bg-paper p-5">
                      <p className="font-display text-3xl font-bold text-petri-800">
                        {s.value}
                      </p>
                      <p className="mt-2 text-[0.8rem] leading-snug text-slate-cool">
                        {s.label}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.2}>
                <ButtonLink
                  href={home.deiTeaser.cta.href}
                  variant="dark"
                  size="lg"
                  withArrow
                  className="mt-8"
                >
                  {home.deiTeaser.cta.label}
                </ButtonLink>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      {/* ----------------------------- Testimonials --------------------------- */}
      <section className="relative isolate overflow-hidden bg-petri-900 py-20 text-paper md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-mesh opacity-[0.18] u-drift"
        />
        <MoleculeField count={16} seed={31} opacity={0.35} />
        <div className="u-wrap relative">
          <SectionHeading
            tone="dark"
            eyebrow={home.testimonials.eyebrow}
            title={home.testimonials.headline}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {testimonials.slice(0, 4).map((t, i) => (
              <Reveal key={t.id} delay={i * 0.07} className="h-full">
                <TestimonialCard testimonial={t} index={i} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-amber-glow/35 bg-amber-glow/10 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-amber-glow">
              <span aria-hidden>●</span>
              {home.testimonials.note}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------ Book a call --------------------------- */}
      <Section tone="paper" id="book">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-grid-lines opacity-40"
        />
        <div className="u-wrap relative">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading
                eyebrow={home.bookCall.eyebrow}
                title={home.bookCall.headline}
                body={home.bookCall.body}
              />
              <ul className="mt-8 space-y-3">
                {home.bookCall.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-3 text-[0.95rem] font-medium text-petri-900"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-petri-950 text-lime-acid">
                      <IconCheck className="h-4 w-4" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-10 rounded-2xl border border-mist bg-surface p-6">
                <p className="u-eyebrow text-petri-600">Or reach us directly</p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="mt-3 block font-display text-2xl font-bold text-petri-950 transition-colors hover:text-magenta-deep"
                >
                  {siteConfig.contact.phone}
                </a>
                <p className="font-mono text-[0.72rem] text-slate-cool">
                  {siteConfig.contact.hours}
                </p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="mt-3 block break-all text-[0.9rem] text-petri-700 underline underline-offset-4 hover:text-magenta-deep"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>

            <Reveal delay={0.12}>
              <div className="rounded-[1.6rem] border border-mist bg-surface p-7 u-shadow-plate md:p-9">
                <SubmissionForm
                  variant="contact"
                  copy={{
                    consentLabel:
                      "I consent to Radical Clinic Staffing storing these details so they can reply to me.",
                    successTitle: "Message received.",
                    successBody:
                      "Thanks — it's landed with a real person. Expect a reply within one working day.",
                  }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}