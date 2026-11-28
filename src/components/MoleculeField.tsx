"use client";

import { useReducedMotion } from "framer-motion";
import { useMemo } from "react";

/** Deterministic PRNG so server and client markup match exactly. */
function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Props = {
  count?: number;
  seed?: number;
  className?: string;
  opacity?: number;
};

/**
 * Drifting molecule lattice used as an ambient background layer.
 * Pure SVG + CSS animation — no canvas, no rAF loop, reduced-motion safe.
 */
export function MoleculeField({
  count = 22,
  seed = 7,
  className = "",
  opacity = 0.85,
}: Props) {
  const reduce = useReducedMotion();

  const { nodes, bonds } = useMemo(() => {
    const rand = mulberry(seed);
    const palette = ["#c8f531", "#14d6f0", "#ff2d7e", "#16c4aa"];
    const n = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: 4 + rand() * 92,
      y: 6 + rand() * 88,
      r: 1.1 + rand() * 2.6,
      color: palette[Math.floor(rand() * palette.length)]!,
      delay: rand() * 8,
      dur: 7 + rand() * 9,
    }));
    const b: { x1: number; y1: number; x2: number; y2: number; o: number }[] =
      [];
    for (let i = 0; i < n.length; i++) {
      for (let j = i + 1; j < n.length; j++) {
        const a = n[i]!;
        const c = n[j]!;
        const d = Math.hypot(a.x - c.x, a.y - c.y);
        if (d < 19) b.push({ x1: a.x, y1: a.y, x2: c.x, y2: c.y, o: 1 - d / 19 });
      }
    }
    return { nodes: n, bonds: b };
  }, [count, seed]);

  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ opacity }}
    >
      <g stroke="#16c4aa" strokeWidth="0.14" fill="none">
        {bonds.map((b, i) => (
          <line
            key={i}
            x1={b.x1}
            y1={b.y1}
            x2={b.x2}
            y2={b.y2}
            opacity={b.o * 0.42}
          />
        ))}
      </g>
      {nodes.map((n) => (
        <circle
          key={n.id}
          cx={n.x}
          cy={n.y}
          r={n.r / 3.2}
          fill={n.color}
          opacity="0.85"
          style={
            reduce
              ? undefined
              : {
                  animation: `rcs-float ${n.dur}s ease-in-out ${n.delay}s infinite`,
                  transformBox: "fill-box",
                  transformOrigin: "center",
                }
          }
        />
      ))}
    </svg>
  );
}

/** Concentric petri-dish rings, used as a large decorative motif. */
export function PetriRings({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none absolute ${className}`}
      viewBox="0 0 400 400"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="rcs-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c8f531" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#14d6f0" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ff2d7e" stopOpacity="0.75" />
        </linearGradient>
      </defs>
      {[190, 155, 120, 85, 50].map((r, i) => (
        <circle
          key={r}
          cx="200"
          cy="200"
          r={r}
          fill="none"
          stroke="url(#rcs-ring)"
          strokeWidth={i % 2 ? 0.9 : 1.6}
          strokeDasharray={i % 2 ? "3 9" : undefined}
          opacity={0.55 - i * 0.05}
        />
      ))}
    </svg>
  );
}