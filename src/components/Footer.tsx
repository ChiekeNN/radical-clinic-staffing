import Link from "next/link";
import { siteConfig } from "@/content/siteConfig";
import { Logo } from "./Logo";
import { MoleculeField } from "./MoleculeField";
import { NewsletterForm } from "./forms/NewsletterForm";
import { IconArrow, IconMail, IconPhone, IconPin } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-petri-950 text-petri-100">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 u-mesh opacity-[0.18] u-drift"
      />
      <MoleculeField count={16} seed={19} opacity={0.35} />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px u-hairline"
      />

      <div className="u-wrap relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-[0.9rem] leading-relaxed text-petri-200/75">
              {siteConfig.footerBlurb}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {siteConfig.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-petri-700 px-3.5 py-1.5 text-[0.75rem] font-medium text-petri-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime-acid hover:text-lime-acid"
                >
                  {s.label}
                  <IconArrow className="h-3 w-3 -rotate-45" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <h2 className="u-eyebrow mb-4 text-petri-400">Pages</h2>
            <ul className="space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.9rem] text-petri-200/80 transition-colors hover:text-lime-acid"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-[0.9rem] text-petri-200/80 transition-colors hover:text-lime-acid"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="u-eyebrow mb-4 text-petri-400">Reach us</h2>
            <ul className="space-y-4 text-[0.88rem]">
              <li className="flex gap-3">
                <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-lime-acid" />
                <span className="text-petri-200/80">
                  {siteConfig.contact.office.line1}
                  <br />
                  {siteConfig.contact.office.line2}
                </span>
              </li>
              <li className="flex gap-3">
                <IconPhone className="mt-0.5 h-4 w-4 shrink-0 text-magenta-hot" />
                <span>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="text-petri-200/80 transition-colors hover:text-lime-acid"
                  >
                    {siteConfig.contact.phone}
                  </a>
                  <span className="mt-0.5 block font-mono text-[0.68rem] text-petri-400">
                    {siteConfig.contact.hours}
                  </span>
                </span>
              </li>
              <li className="flex gap-3">
                <IconMail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-dapi" />
                <a
                  href={siteConfig.contact.emailHref}
                  className="break-all text-petri-200/80 transition-colors hover:text-lime-acid"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-petri-800/80 pt-7 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[0.72rem] text-petri-400">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono text-[0.72rem] text-petri-400">
            Cambridge, MA · Life Sciences only · No job boards, ever
          </p>
        </div>
      </div>
    </footer>
  );
}