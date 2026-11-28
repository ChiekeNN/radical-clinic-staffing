import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});

export const IconHelix = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 3c0 4 10 5 10 9s-10 5-10 9" />
    <path d="M17 3c0 4-10 5-10 9s10 5 10 9" />
    <path d="M8.4 7h7.2M7.2 11h9.6M8.4 17h7.2" />
  </svg>
);

export const IconNetwork = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="5" r="2.2" />
    <circle cx="5" cy="17" r="2.2" />
    <circle cx="19" cy="17" r="2.2" />
    <circle cx="12" cy="12.5" r="1.6" />
    <path d="M12 7.2v3.7M10.6 13.8 6.6 15.9M13.4 13.8l4 2.1M7 17h10" />
  </svg>
);

export const IconProcess = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3" y="4" width="6" height="5" rx="1.4" />
    <rect x="15" y="15" width="6" height="5" rx="1.4" />
    <path d="M9 6.5h4.5A3.5 3.5 0 0 1 17 10v5" />
    <path d="M6 9v6.5A2.5 2.5 0 0 0 8.5 18H15" />
  </svg>
);

export const IconChart = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 20V4" />
    <path d="M4 20h16" />
    <path d="M8 17v-5M12.5 17V8M17 17v-7" />
  </svg>
);

export const IconSpark = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3l1.9 5.4L19.5 10l-5.6 1.6L12 17l-1.9-5.4L4.5 10l5.6-1.6z" />
    <path d="M18.5 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
  </svg>
);

export const IconRetained = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3.2 20 7v5.4c0 4.3-3.2 7.4-8 8.4-4.8-1-8-4.1-8-8.4V7z" />
    <path d="m9 12.2 2.1 2.1L15.4 10" />
  </svg>
);

export const IconContingent = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M13.5 2.5 5 13.2h5.6L9.9 21.5 18.5 10.6h-5.7z" />
  </svg>
);

export const IconToolkit = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3.5 8.5h17v10a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z" />
    <path d="M9 8.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2.5" />
    <path d="M3.5 13.5h17M11 12.5h2" />
  </svg>
);

export const IconAts = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3.2" y="4.8" width="17.6" height="15.4" rx="2.2" />
    <path d="M3.2 9.4h17.6M8 3.2v3.4M16 3.2v3.4" />
    <path d="m8.6 14.4 2 2 4-4.2" />
  </svg>
);

export const IconPin = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const IconPhone = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6.4 3.5h3l1.6 4-2 1.4a12 12 0 0 0 6.1 6.1l1.4-2 4 1.6v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.4 5.7a2 2 0 0 1 2-2.2z" />
  </svg>
);

export const IconMail = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3" y="5" width="18" height="14" rx="2.2" />
    <path d="m3.6 6.6 8.4 6 8.4-6" />
  </svg>
);

export const IconChat = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20.5 12.2c0 3.9-3.8 7-8.5 7a10 10 0 0 1-2.6-.34L4.2 20.5l1.3-3.6A6.6 6.6 0 0 1 3.5 12.2c0-3.9 3.8-7 8.5-7s8.5 3.1 8.5 7z" />
  </svg>
);

export const IconTarget = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.2" />
    <circle cx="12" cy="12" r="4.4" />
    <circle cx="12" cy="12" r="1.1" fill="currentColor" />
  </svg>
);

export const IconPrep = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 4.5h11.5L20 8v11.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1z" />
    <path d="M16 4.5V8h3.6M7.6 12.5h8M7.6 16h5.5" />
  </svg>
);

export const IconOffer = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3.5v17" />
    <path d="M16 7.2c-.8-1.4-2.3-2.2-4-2.2-2.2 0-3.8 1.2-3.8 3s1.6 2.6 4 3.2 4.2 1.4 4.2 3.4-1.8 3.2-4.2 3.2c-2 0-3.6-.9-4.4-2.4" />
  </svg>
);

export const IconCare = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 20.2s-7.4-4.4-7.4-9.4A4.3 4.3 0 0 1 12 8.1a4.3 4.3 0 0 1 7.4 2.7c0 5-7.4 9.4-7.4 9.4z" />
  </svg>
);

export const IconArrow = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4.5 12h15M13.4 6l6 6-6 6" />
  </svg>
);

export const IconCheck = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m4.8 12.6 4.6 4.6L19.4 7" />
  </svg>
);

export const IconClose = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const IconMenu = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const IconQuote = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M9.3 5.4C6 6.9 4 9.9 4 13.4c0 3.1 1.8 5.2 4.4 5.2 2.2 0 3.8-1.6 3.8-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8.1-1 .1.4-1.6 1.9-3.2 3.7-4.1zM20 5.4c-3.3 1.5-5.3 4.5-5.3 8 0 3.1 1.8 5.2 4.4 5.2 2.2 0 3.8-1.6 3.8-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8.1-1 .1.4-1.6 1.9-3.2 3.7-4.1z" />
  </svg>
);

export const IconUpload = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 16.5V4.8M7.8 9 12 4.8 16.2 9" />
    <path d="M4.5 15.5v3a1.8 1.8 0 0 0 1.8 1.8h11.4a1.8 1.8 0 0 0 1.8-1.8v-3" />
  </svg>
);

export const IconFlask = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M9.5 3.5h5M10.5 3.5v6.2L5.6 18a2 2 0 0 0 1.7 3h9.4a2 2 0 0 0 1.7-3l-4.9-8.3V3.5" />
    <path d="M7.6 15h8.8" />
  </svg>
);

export const iconMap = {
  helix: IconHelix,
  network: IconNetwork,
  process: IconProcess,
  chart: IconChart,
  spark: IconSpark,
  retained: IconRetained,
  contingent: IconContingent,
  toolkit: IconToolkit,
  ats: IconAts,
  pin: IconPin,
  phone: IconPhone,
  mail: IconMail,
  chat: IconChat,
  target: IconTarget,
  prep: IconPrep,
  offer: IconOffer,
  care: IconCare,
  flask: IconFlask,
} as const;

export type IconName = keyof typeof iconMap;