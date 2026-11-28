import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/primitives/SectionHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { SubmissionForm } from "@/components/forms/SubmissionForm";
import { MoleculeField, PetriRings } from "@/components/MoleculeField";
import { ButtonLink } from "@/components/primitives/Button";
import { iconMap } from "@/components/Icons";
import { contact } from "@/content/contact";
import { siteConfig } from "@/content/siteConfig";
import { accentHex } from "@/lib/accents";

export const metadata: Metadata = {
  title: "Contact Us — say hello, we're friendly (slightly nerdy)",
  description:
    "Talk to Radical Clinic Staffing: 130 Bishop Allen Dr, 5th Floor, Cambridge, MA 02139. Call (508) 204-5805, Mon–Fri 9am–6pm EST, or email hello@radicalclinicstaffing.com.",
  alternates: { canonical: "/contact-us" },
  openGraph: {
    title: `Contact ${siteConfig.name}`,
    description: contact.hero.lede,
    url: "/contact-us",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* ---------------------------------- Hero --------------------------------- */}
      <section className="relative isolate overflow-hidden bg-petri-950 pb-16 pt-32 text-paper md:pb-20 md:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-mesh opacity-[0.22] u-drift"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-grid-lines opacity-30"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 u-grain" />
        <MoleculeField count={24} seed={89} opacity={0.45} />
        <PetriRings className="-left-32 top-0 h-[30rem] w-[30rem] opacity-30 u-orbit" />

        <div className="u-wrap relative">
          <Reveal>
            <p className="u-eyebrow inline-flex items-center gap-2.5 rounded-full border border-cyan-dapi/30 bg-cyan-dapi/[0.08] px-4 py-1.5 text-cyan-dapi">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-dapi" />
              {contact.hero.eyebrow}
            </p>
          </Reveal>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,6.4vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.035em]">
            {contact.hero.headline.map((line, i) => (
              <Reveal key={line} delay={0.07 * i} className="block">
                <span className={i === 2 ? "u-text-gradient" : "block"}>
                  {line}
                </span>
              </Reveal>
            ))}
          </h1>
          <Reveal delay={0.24}>
            <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-petri-100/80">
              {contact.hero.lede}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------ Contact cards ---------------------------- */}
      <Section tone="paper" id="details">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-wells opacity-[0.12]"
        />
        <div className="u-wrap relative">
          <div className="grid gap-5 md:grid-cols-3">
            {contact.cards.map((card, i) => {
              const Icon = iconMap[card.icon];
              const href =
                card.id === "phone"
                  ? siteConfig.contact.phoneHref
                  : card.id === "email"
                    ? siteConfig.contact.emailHref
                    : `https://maps.google.com/?q=${siteConfig.contact.office.mapsQuery}`;
              return (
                <Reveal key={card.id} delay={i * 0.08} className="h-full">
                  <a
                    href={href}
                    target={card.id === "office" ? "_blank" : undefined}
                    rel={card.id === "office" ? "noopener noreferrer" : undefined}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-mist bg-surface p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_36px_70px_-45px_rgba(6,59,55,0.6)]"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-1"
                      style={{ backgroundColor: accentHex[card.accent] }}
                    />
                    <span
                      className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-petri-950 transition-transform duration-500 group-hover:rotate-6"
                      style={{ color: accentHex[card.accent] }}
                    >
                      <Icon className="h-5.5 w-5.5" />
                    </span>
                    <h2 className="mt-5 text-xl text-petri-950">{card.title}</h2>
                    <div className="mt-3 space-y-0.5">
                      {card.lines.map((l) => (
                        <p
                          key={l}
                          className="break-words text-[0.95rem] font-semibold text-petri-800"
                        >
                          {l}
                        </p>
                      ))}
                    </div>
                    <p className="mt-auto pt-5 font-mono text-[0.7rem] leading-relaxed text-slate-cool">
                      {card.note}
                    </p>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ----------------------------------- Form -------------------------------- */}
      <Section tone="light" id="message">
        <div className="u-wrap relative">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <SectionHeading
                eyebrow={contact.form.eyebrow}
                title={contact.form.headline}
                body={contact.form.body}
              />
              <div className="mt-8 rounded-2xl border border-mist bg-paper p-6">
                <p className="u-eyebrow text-petri-600">Office hours</p>
                <p className="mt-2 font-display text-xl font-bold text-petri-950">
                  {siteConfig.contact.hours}
                </p>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-slate-cool">
                  Outside those hours we still read messages — we just reply
                  slightly slower and with more coffee.
                </p>
              </div>
            </div>

            <Reveal delay={0.12}>
              <div className="rounded-[1.6rem] border border-mist bg-surface p-7 u-shadow-plate md:p-9">
                <SubmissionForm
                  variant="contact"
                  copy={{
                    consentLabel: contact.form.consentLabel,
                    successTitle: contact.form.successTitle,
                    successBody: contact.form.successBody,
                  }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ----------------------------------- Map --------------------------------- */}
      <Section tone="paper" id="map">
        <div className="u-wrap relative">
          <SectionHeading
            eyebrow="Find us"
            title={contact.map.title}
            body={contact.map.body}
          />
          <Reveal delay={0.1}>
            <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-mist bg-surface p-2 u-shadow-plate">
              <iframe
                title={`Map showing ${siteConfig.name} at ${siteConfig.contact.office.line1}, ${siteConfig.contact.office.line2}`}
                src={`https://www.google.com/maps?q=${siteConfig.contact.office.mapsQuery}&output=embed`}
                width="100%"
                height="420"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[24rem] w-full rounded-[1.2rem] border-0 grayscale-[0.15]"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* --------------------------------- Booking ------------------------------- */}
      <section
        id="book"
        className="relative isolate overflow-hidden bg-petri-900 py-20 text-paper md:py-28"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 u-mesh opacity-[0.2] u-drift"
        />
        <MoleculeField count={16} seed={97} opacity={0.35} />
        <div className="u-wrap relative">
          <SectionHeading
            tone="dark"
            eyebrow={contact.booking.eyebrow}
            title={contact.booking.headline}
            body={contact.booking.body}
            align="center"
          />
          <Reveal delay={0.12}>
            <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-[1.5rem] border border-petri-700 bg-petri-950/60 p-2">
              <iframe
                title="Book a call with Radical Clinic Staffing"
                src={`${siteConfig.contact.bookingUrl}?hide_gdpr_banner=1&background_color=063b37&text_color=f4f1e8&primary_color=c8f531`}
                width="100%"
                height="640"
                loading="lazy"
                className="h-[36rem] w-full rounded-[1.2rem] border-0"
              />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <ButtonLink
                href={siteConfig.contact.bookingUrl}
                size="lg"
                withArrow
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the calendar
              </ButtonLink>
              <ButtonLink
                href={siteConfig.contact.phoneHref}
                size="lg"
                variant="outline"
              >
                Or call {siteConfig.contact.phone}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}