import type { ReactNode } from "react";
import { MoleculeField } from "./MoleculeField";
import { ButtonLink } from "./primitives/Button";
import { Reveal } from "./primitives/Reveal";

type Cta = { label: string; href: string };

export function CTASection({
  eyebrow = "Next step",
  headline,
  body,
  primary,
  secondary,
  children,
  id,
}: {
  eyebrow?: string;
  headline: string;
  body: string;
  primary?: Cta;
  secondary?: Cta;
  children?: ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      className="relative isolate overflow-hidden bg-petri-900 py-20 text-paper md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 u-mesh opacity-25 u-drift"
      />
      <MoleculeField count={18} seed={23} opacity={0.45} />
      <div aria-hidden className="pointer-events-none absolute inset-0 u-grain" />

      <div className="u-wrap relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <p className="u-eyebrow mb-4 text-lime-acid">{eyebrow}</p>
            <h2 className="max-w-2xl text-[clamp(1.9rem,4.6vw,3.2rem)] leading-[1.05]">
              {headline}
            </h2>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-petri-100/80">
              {body}
            </p>
            {(primary || secondary) && (
              <div className="mt-8 flex flex-wrap gap-3.5">
                {primary && (
                  <ButtonLink href={primary.href} size="lg" withArrow>
                    {primary.label}
                  </ButtonLink>
                )}
                {secondary && (
                  <ButtonLink href={secondary.href} size="lg" variant="outline">
                    {secondary.label}
                  </ButtonLink>
                )}
              </div>
            )}
          </Reveal>
          {children && <Reveal delay={0.12}>{children}</Reveal>}
        </div>
      </div>
    </section>
  );
}