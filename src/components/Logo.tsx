import Link from "next/link";
import { siteConfig } from "@/content/siteConfig";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="rcs-logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c8f531" />
          <stop offset="52%" stopColor="#16c4aa" />
          <stop offset="100%" stopColor="#14d6f0" />
        </linearGradient>
      </defs>
      <path
        d="M24 2.6 43 13.3v21.4L24 45.4 5 34.7V13.3z"
        fill="url(#rcs-logo-g)"
        opacity="0.16"
      />
      <path
        d="M24 2.6 43 13.3v21.4L24 45.4 5 34.7V13.3z"
        fill="none"
        stroke="url(#rcs-logo-g)"
        strokeWidth="2"
      />
      <path
        d="M18 33V15h7.4a5.3 5.3 0 0 1 0 10.6H20.8"
        fill="none"
        stroke="#c8f531"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m24.6 25.6 6 7.4"
        fill="none"
        stroke="#ff2d7e"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="31.6" cy="16.4" r="2.4" fill="#14d6f0" />
    </svg>
  );
}

export function Logo({
  tone = "dark",
  className = "",
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label={`${siteConfig.name} — home`}
    >
      <span className="transition-transform duration-500 group-hover:rotate-[18deg]">
        <LogoMark />
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-[1.02rem] font-bold tracking-tight ${
            tone === "dark" ? "text-paper" : "text-petri-950"
          }`}
        >
          Radical
        </span>
        <span
          className={`block font-mono text-[0.58rem] uppercase tracking-[0.24em] ${
            tone === "dark" ? "text-petri-300" : "text-petri-600"
          }`}
        >
          Clinic Staffing
        </span>
      </span>
    </Link>
  );
}