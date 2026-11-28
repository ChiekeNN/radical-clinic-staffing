"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { siteConfig } from "@/content/siteConfig";
import { Logo } from "./Logo";
import { IconClose, IconMenu, IconPhone } from "./Icons";
import { ButtonLink } from "./primitives/Button";

export function Header() {
  const pathname = usePathname();
  return <HeaderForPath key={pathname} pathname={pathname} />;
}

function HeaderForPath({ pathname }: { pathname: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-lime-acid focus:px-5 focus:py-2.5 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-petri-800/60 bg-petri-950/92 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-petri-950/85 to-transparent",
        ].join(" ")}
      >
        <div className="u-wrap flex h-[4.6rem] items-center justify-between gap-4 md:h-[5.2rem]">
          <Logo />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex"
          >
            {siteConfig.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "relative rounded-full px-3.5 py-2 text-[0.86rem] font-medium transition-colors duration-300",
                    active
                      ? "text-lime-acid"
                      : "text-petri-100/75 hover:text-paper",
                  ].join(" ")}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="rcs-nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-lime-acid/30 bg-lime-acid/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 text-[0.82rem] font-medium text-petri-100/70 transition-colors hover:text-lime-acid"
            >
              <IconPhone className="h-4 w-4" />
              {siteConfig.contact.phone}
            </a>
            <ButtonLink href={siteConfig.cta.href} size="md" withArrow>
              {siteConfig.cta.label}
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-petri-700/70 bg-petri-900/70 text-paper transition-colors hover:border-lime-acid hover:text-lime-acid lg:hidden"
          >
            {open ? (
              <IconClose className="h-5 w-5" />
            ) : (
              <IconMenu className="h-5 w-5" />
            )}
          </button>
        </div>

        <motion.div
          className="h-[2px] origin-left bg-gradient-to-r from-lime-acid via-cyan-dapi to-magenta-hot"
          style={{ scaleX: progress }}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 0.84, 0.36, 1] }}
            className="fixed inset-x-0 top-[4.6rem] z-40 max-h-[calc(100dvh-4.6rem)] overflow-y-auto border-b border-petri-800 bg-petri-950/98 px-5 pb-8 pt-4 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {siteConfig.nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05 }}
                >
                  <Link
                    href={item.href}
                    className={[
                      "flex items-center justify-between border-b border-petri-800/70 py-4 font-display text-xl font-semibold transition-colors",
                      isActive(item.href)
                        ? "text-lime-acid"
                        : "text-paper hover:text-lime-acid",
                    ].join(" ")}
                  >
                    {item.label}
                    <span className="font-mono text-[0.6rem] text-petri-400">
                      0{i + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink href={siteConfig.cta.href} size="lg" withArrow>
                {siteConfig.cta.label}
              </ButtonLink>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-petri-700 py-3 text-sm font-medium text-petri-100"
              >
                <IconPhone className="h-4 w-4" />
                {siteConfig.contact.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}