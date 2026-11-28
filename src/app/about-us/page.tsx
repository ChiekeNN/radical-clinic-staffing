import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/primitives/SectionHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { CTASection } from "@/components/CTASection";
import { MoleculeField } from "@/components/MoleculeField";
import { IconArrow, IconMail, IconPhone, IconPin } from "@/components/Icons";
import { about } from "@/content/about";
import { siteConfig } from "@/content/siteConfig";
import { getCaseStudies } from "@/lib/data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About Us — moxie, and decoding success one hire at a time",
  description:
    "Why Radical Clinic Staffing exists: biotech founders were getting subpar candidates and processes built for multinationals. Read our story, our mission and five real case studies.",
  alternates: { canonical: "/about-us" },
  openGraph: {
    title: `About ${siteConfig.name}`,
    description: about.hero.lede,
    url: "/about-us",
  },
};

export default async function AboutPage() {
  const caseStudies = await getCaseStudies();

  return (
    <>
      <Hero
        eyebrow={about.hero.eyebrow}
        headline={about.hero.headline}
        lede={about.hero.lede}
        primary={{ label: "Work with us", href: "/contact-us" }}
        secondary={{ label: "See our services", href: "/clients" }}
        image={about.hero.image}
      />

      {/* ------------------------------- Why we exist ------------------------------ */}
      <Section tone="paper" id="why-we-exist">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-wells opacity-[0.12]"
        />
        <div className="u-wrap relative grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow={about.why.eyebrow}
              title={about.why.headline}
            />
            <div className="mt-6 max-w-2xl space-y-4">
              {about.why.body.map((p, i) => (
                <Reveal key={p} delay={i * 0.07}>
                  <p className="text-[1.02rem] leading-relaxed text-slate-cool">
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.12}>
            <div className="overflow-hidden rounded-[1.4rem] border border-mist bg-surface u-shadow-plate">
              <div className="grid grid-cols-2 border-b border-mist bg-paper">
                <p className="u-eyebrow border-r border-mist px-5 py-3 text-slate-cool">
                  Everyone else
                </p>
                <p className="u-eyebrow px-5 py-3 text-petri-700">Radical</p>
              </div>
              {about.why.contrasts.map((c) => (
                <div
                  key={c.us}
                  className="grid grid-cols-2 border-b border-mist last:border-b-0"
                >
                  <p className="border-r border-mist px-5 py-4 text-[0.85rem] leading-relaxed text-slate-cool line-through decoration-danger/40">
                    {c.them}
                  </p>
                  <p className="flex items-start gap-2 px-5 py-4 text-[0.85rem] font-medium leading-relaxed text-petri-950">
                    <IconArrow className="mt-0.5 h-4 w-4 shrink-0 text-lime-deep" />
                    {c.us}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ------------------------------- Case studies ------------------------------ */}
      <Section tone="light" id="case-studies">
        <div className="u-wrap relative">
          <SectionHeading
            eyebrow={about.caseStudies.eyebrow}
            title={about.caseStudies.headline}
            body={about.caseStudies.body}
          />
          <div className="mt-12 space-y-4">
            {caseStudies.map((study, i) => (
              <Reveal key={study.id} delay={Math.min(i * 0.05, 0.25)}>
                <CaseStudyCard study={study} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* --------------------------------- Mission -------------------------------- */}
      <section className="relative isolate overflow-hidden bg-petri-950 py-20 text-paper md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-mesh opacity-[0.22] u-drift"
        />
        <MoleculeField count={22} seed={17} opacity={0.45} />
        <div aria-hidden className="pointer-events-none absolute inset-0 u-grain" />
        <div className="u-wrap relative">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <SectionHeading
              tone="dark"
              eyebrow={about.mission.eyebrow}
              title={about.mission.headline}
              body={about.mission.body}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {about.mission.values.map((v, i) => (
                <Reveal key={v.id} delay={i * 0.07}>
                  <div className="group h-full rounded-2xl border border-petri-800 bg-petri-900/45 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-lime-acid/50">
                    <p className="font-display text-lg font-bold text-lime-acid">
                      {v.title}
                    </p>
                    <p className="mt-2 text-[0.87rem] leading-relaxed text-petri-100/75">
                      {v.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------- Drop us a line ---------------------------- */}
      <Section tone="paper" id="drop-us-a-line">
        <div className="u-wrap relative">
          <SectionHeading
            eyebrow={about.dropUs.eyebrow}
            title={about.dropUs.headline}
            align="center"
          />
          <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-3">
            {[
              {
                icon: IconPin,
                label: "Our office",
                value: `${siteConfig.contact.office.line1}, ${siteConfig.contact.office.line2}`,
                href: `https://maps.google.com/?q=${siteConfig.contact.office.mapsQuery}`,
                accent: "text-lime-deep",
              },
              {
                icon: IconPhone,
                label: "Call us",
                value: siteConfig.contact.phone,
                href: siteConfig.contact.phoneHref,
                accent: "text-magenta-deep",
              },
              {
                icon: IconMail,
                label: "Email us",
                value: siteConfig.contact.email,
                href: siteConfig.contact.emailHref,
                accent: "text-petri-700",
              },
            ].map((c, i) => (
              <Reveal key={c.label} delay={i * 0.08} className="h-full">
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex h-full flex-col rounded-[1.4rem] border border-mist bg-surface p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-petri-300 hover:shadow-[0_30px_60px_-40px_rgba(6,59,55,0.6)]"
                >
                  <c.icon className={`h-6 w-6 ${c.accent}`} />
                  <p className="u-eyebrow mt-5 text-slate-cool">{c.label}</p>
                  <p className="mt-2 break-words text-[0.95rem] font-semibold leading-relaxed text-petri-950">
                    {c.value}
                  </p>
                  <span className="mt-auto pt-4 font-mono text-[0.68rem] text-petri-600 transition-transform duration-300 group-hover:translate-x-1">
                    Open →
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CTASection
        eyebrow="Ready when you are"
        headline="Bring us the role everyone else said was impossible."
        body="We'll map the market, benchmark the comp and tell you honestly how long it will take. If we're not the right firm, we'll say so on the first call."
        primary={{ label: "Book a call", href: "/contact-us" }}
        secondary={{ label: "Read our DEI approach", href: "/diversity-equity-and-inclusion" }}
      />
    </>
  );
}