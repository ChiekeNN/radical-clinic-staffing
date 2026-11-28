export type Stat = {
  id: string;
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  detail: string;
  accent: "lime" | "magenta" | "cyan" | "amber";
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
};

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  tag: string;
  problem: string;
  solution: string;
  impact: string;
  metric: string;
  metricLabel: string;
  published: boolean;
};

export type Service = {
  id: string;
  name: string;
  kicker: string;
  summary: string;
  bullets: string[];
  bestFor: string;
  icon: "retained" | "contingent" | "toolkit" | "ats";
  accent: "lime" | "magenta" | "cyan" | "amber";
};

export type ProcessStep = {
  id: string;
  step: string;
  title: string;
  body: string;
  deliverable: string;
};

export type Faq = { id: string; q: string; a: string };