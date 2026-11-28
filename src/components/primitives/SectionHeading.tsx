import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  body,
  tone = "light",
  align = "left",
  className = "",
  children,
}: Props) {
  const dark = tone === "dark";
  return (
    <Reveal
      className={[
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className,
      ].join(" ")}
    >
      {eyebrow && (
        <p
          className={[
            "u-eyebrow mb-4 flex items-center gap-2.5",
            align === "center" ? "justify-center" : "",
            dark ? "text-lime-acid" : "text-petri-600",
          ].join(" ")}
        >
          <span
            className={[
              "inline-block h-1.5 w-1.5 rounded-full",
              dark ? "bg-lime-acid" : "bg-magenta-hot",
            ].join(" ")}
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={[
          "text-[clamp(1.9rem,4.4vw,3.15rem)] leading-[1.06]",
          dark ? "text-paper" : "text-petri-950",
        ].join(" ")}
      >
        {title}
      </h2>
      {body && (
        <div
          className={[
            "mt-5 text-[1.02rem] leading-relaxed",
            dark ? "text-petri-100/80" : "text-slate-cool",
          ].join(" ")}
        >
          {typeof body === "string" ? <p>{body}</p> : body}
        </div>
      )}
      {children}
    </Reveal>
  );
}

export function Section({
  id,
  children,
  className = "",
  tone = "light",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark" | "paper";
}) {
  const tones = {
    light: "bg-surface text-petri-950",
    paper: "bg-paper text-petri-950",
    dark: "bg-petri-950 text-paper",
  };
  return (
    <section
      id={id}
      className={`relative overflow-hidden py-20 md:py-28 ${tones[tone]} ${className}`}
    >
      {children}
    </section>
  );
}