import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/primitives/SectionHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { MoleculeField } from "@/components/MoleculeField";
import { privacy } from "@/content/contact";
import { siteConfig } from "@/content/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Radical Clinic Staffing collects, stores, shares and deletes your personal data — and how to exercise your rights.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-petri-950 pb-14 pt-32 text-paper md:pb-16 md:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-mesh opacity-[0.18] u-drift"
        />
        <MoleculeField count={16} seed={103} opacity={0.4} />
        <div className="u-wrap relative">
          <p className="u-eyebrow text-lime-acid">Legal</p>
          <h1 className="mt-4 text-[clamp(2.2rem,5.4vw,3.6rem)] leading-[1.02]">
            {privacy.title}
          </h1>
          <p className="mt-4 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-petri-300">
            {privacy.updated}
          </p>
          <p className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-petri-100/80">
            {privacy.intro}
          </p>
        </div>
      </section>

      <Section tone="paper">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-grid-lines opacity-40"
        />
        <div className="u-wrap relative grid gap-12 lg:grid-cols-[0.32fr_0.68fr]">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <p className="u-eyebrow mb-4 text-petri-600">On this page</p>
            <ul className="space-y-2 border-l border-mist pl-4">
              {privacy.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="block text-[0.88rem] text-slate-cool transition-colors hover:text-petri-800"
                  >
                    {s.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-10">
            {privacy.sections.map((s, i) => (
              <Reveal key={s.id} delay={Math.min(i * 0.04, 0.2)}>
                <section id={s.id} className="scroll-mt-28">
                  <h2 className="flex items-baseline gap-3 text-[1.6rem] text-petri-950">
                    <span className="font-mono text-[0.8rem] text-magenta-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.heading}
                  </h2>
                  <div className="mt-4 space-y-3.5">
                    {s.body.map((p) => (
                      <p
                        key={p}
                        className="text-[0.98rem] leading-relaxed text-slate-cool"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}

            <Reveal>
              <div className="rounded-[1.4rem] border border-mist bg-surface p-7">
                <p className="u-eyebrow text-petri-600">Data requests</p>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-slate-cool">
                  Email{" "}
                  <a
                    href={siteConfig.contact.emailHref}
                    className="font-semibold text-petri-800 underline underline-offset-4 hover:text-magenta-deep"
                  >
                    {siteConfig.contact.email}
                  </a>{" "}
                  or write to us at {siteConfig.contact.office.line1},{" "}
                  {siteConfig.contact.office.line2}. Back to{" "}
                  <Link
                    href="/"
                    className="font-semibold text-petri-800 underline underline-offset-4 hover:text-magenta-deep"
                  >
                    the homepage
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}