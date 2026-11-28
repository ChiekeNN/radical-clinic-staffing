import Link from "next/link";
import { MoleculeField, PetriRings } from "@/components/MoleculeField";
import { ButtonLink } from "@/components/primitives/Button";
import { notFound } from "@/content/contact";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[86vh] items-center overflow-hidden bg-petri-950 py-32 text-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 u-mesh opacity-[0.22] u-drift"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 u-wells opacity-[0.1]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 u-grain" />
      <MoleculeField count={26} seed={131} opacity={0.5} />
      <PetriRings className="right-[-10rem] top-1/2 h-[38rem] w-[38rem] -translate-y-1/2 opacity-40 u-orbit" />

      <div className="u-wrap relative">
        <p className="font-display text-[clamp(6rem,22vw,16rem)] font-bold leading-[0.8] u-text-gradient">
          {notFound.code}
        </p>
        <h1 className="mt-6 text-[clamp(1.9rem,4.6vw,3.2rem)] leading-[1.05]">
          {notFound.headline}
        </h1>
        <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-petri-100/80">
          {notFound.body}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          {notFound.links.map((l, i) => (
            <ButtonLink
              key={l.href}
              href={l.href}
              size="lg"
              variant={i === 0 ? "primary" : "outline"}
              withArrow={i === 0}
            >
              {l.label}
            </ButtonLink>
          ))}
        </div>
        <p className="mt-10 font-mono text-[0.72rem] uppercase tracking-[0.2em] text-petri-400">
          Error 404 · null result · try another well
        </p>
        <Link
          href="/contact-us"
          className="mt-3 inline-block font-mono text-[0.72rem] text-petri-300 underline underline-offset-4 hover:text-lime-acid"
        >
          Think this is our fault? Tell us.
        </Link>
      </div>
    </section>
  );
}