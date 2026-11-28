import Image from "next/image";
import type { ReactNode } from "react";
import { MoleculeField, PetriRings } from "./MoleculeField";
import { ButtonLink } from "./primitives/Button";
import { Reveal } from "./primitives/Reveal";

type Cta = { label: string; href: string };

type HeroProps = {
  eyebrow: string;
  headline: readonly string[];
  lede: string;
  primary?: Cta;
  secondary?: Cta;
  image?: { src: string; alt: string };
  showImageCaption?: boolean;
  children?: ReactNode;
  ticker?: readonly string[];
};

export function Hero({
  eyebrow,
  headline,
  lede,
  primary,
  secondary,
  image,
  showImageCaption = true,
  children,
  ticker,
}: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-petri-950 pb-16 pt-32 text-paper md:pb-24 md:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 u-mesh opacity-[0.22] u-drift"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 u-grid-lines opacity-[0.35]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 u-grain" />
      <MoleculeField count={26} seed={11} opacity={0.5} />
      <PetriRings className="-right-24 top-10 h-[34rem] w-[34rem] opacity-40 u-orbit md:-right-20" />

      <div className="u-wrap relative">
        <div
          className={
            image
              ? "grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]"
              : "max-w-4xl"
          }
        >
          <div>
            <Reveal>
              <p className="u-eyebrow inline-flex items-center gap-2.5 rounded-full border border-lime-acid/30 bg-lime-acid/[0.08] px-4 py-1.5 text-lime-acid">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-lime-acid u-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-acid" />
                </span>
                {eyebrow}
              </p>
            </Reveal>

            <h1 className="mt-6 text-[clamp(2.4rem,6.6vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.035em]">
              {headline.map((line, i) => (
                <Reveal key={line} delay={0.08 * i + 0.05} className="block">
                  <span
                    className={
                      i === headline.length - 1 && headline.length > 1
                        ? "u-text-gradient"
                        : "block"
                    }
                  >
                    {line}
                  </span>
                </Reveal>
              ))}
            </h1>

            <Reveal delay={0.28}>
              <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-petri-100/80">
                {lede}
              </p>
            </Reveal>

            {(primary || secondary) && (
              <Reveal delay={0.36}>
                <div className="mt-9 flex flex-wrap gap-3.5">
                  {primary && (
                    <ButtonLink href={primary.href} size="lg" withArrow>
                      {primary.label}
                    </ButtonLink>
                  )}
                  {secondary && (
                    <ButtonLink
                      href={secondary.href}
                      size="lg"
                      variant="outline"
                    >
                      {secondary.label}
                    </ButtonLink>
                  )}
                </div>
              </Reveal>
            )}
          </div>

          {image && (
            <Reveal delay={0.24} className="relative">
              <div className="relative mx-auto max-w-md">
                <div
                  aria-hidden
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-lime-acid/25 via-cyan-dapi/15 to-magenta-hot/25 blur-xl"
                />
                <figure className="relative overflow-hidden rounded-[1.6rem] border border-petri-700/70 u-shadow-lift">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={720}
                    height={880}
                    priority
                    sizes="(max-width: 1024px) 90vw, 34vw"
                    className="h-[26rem] w-full object-cover md:h-[32rem]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-petri-950 via-petri-950/25 to-transparent"
                  />
                  {showImageCaption && (
                    <figcaption className="absolute bottom-4 left-4 right-4 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-petri-200/80">
                      Specimen · Cambridge, MA
                    </figcaption>
                  )}
                </figure>
              </div>
            </Reveal>
          )}
        </div>

        {children}
      </div>

      {ticker && (
        <div className="relative mt-16 overflow-hidden border-y border-petri-800/70 bg-petri-900/40 py-3.5">
          <div className="flex w-max u-marquee gap-10 pr-10">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-10">
                {ticker.map((t) => (
                  <span
                    key={`${dup}-${t}`}
                    className="flex items-center gap-10 whitespace-nowrap font-mono text-[0.72rem] uppercase tracking-[0.24em] text-petri-200/70"
                  >
                    {t}
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 rounded-full bg-magenta-hot"
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}