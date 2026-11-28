export type Accent = "lime" | "magenta" | "cyan" | "amber";

export const accentText: Record<Accent, string> = {
  lime: "text-lime-acid",
  magenta: "text-magenta-hot",
  cyan: "text-cyan-dapi",
  amber: "text-amber-glow",
};

export const accentTextOnLight: Record<Accent, string> = {
  lime: "text-lime-deep",
  magenta: "text-magenta-deep",
  cyan: "text-petri-700",
  amber: "text-warning",
};

export const accentBg: Record<Accent, string> = {
  lime: "bg-lime-acid",
  magenta: "bg-magenta-hot",
  cyan: "bg-cyan-dapi",
  amber: "bg-amber-glow",
};

export const accentBorder: Record<Accent, string> = {
  lime: "border-lime-acid/60",
  magenta: "border-magenta-hot/60",
  cyan: "border-cyan-dapi/60",
  amber: "border-amber-glow/60",
};

export const accentRing: Record<Accent, string> = {
  lime: "shadow-[0_0_0_1px_rgba(200,245,49,0.35),0_24px_60px_-30px_rgba(200,245,49,0.55)]",
  magenta:
    "shadow-[0_0_0_1px_rgba(255,45,126,0.35),0_24px_60px_-30px_rgba(255,45,126,0.55)]",
  cyan: "shadow-[0_0_0_1px_rgba(20,214,240,0.35),0_24px_60px_-30px_rgba(20,214,240,0.55)]",
  amber:
    "shadow-[0_0_0_1px_rgba(255,182,39,0.35),0_24px_60px_-30px_rgba(255,182,39,0.55)]",
};

export const accentHex: Record<Accent, string> = {
  lime: "#c8f531",
  magenta: "#ff2d7e",
  cyan: "#14d6f0",
  amber: "#ffb627",
};

export const accentSoftBg: Record<Accent, string> = {
  lime: "bg-lime-acid/12",
  magenta: "bg-magenta-hot/10",
  cyan: "bg-cyan-dapi/12",
  amber: "bg-amber-glow/12",
};