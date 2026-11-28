import type { Faq, ProcessStep, Service } from "./types";

/** PLACEHOLDER COPY — Services page. Flagged for client review. */
export const services = {
  reviewFlag:
    "Placeholder copy — written from the source site's structure. Please review and approve before launch.",

  hero: {
    eyebrow: "For Start-ups",
    headline: ["Recruitment that reads", "the abstract first."],
    lede:
      "We coordinate every stage of your search: sourcing, scheduling, feedback, debrief facilitation and candidate management. You keep doing science. We'll keep the funnel moving.",
    primaryCta: { label: "Start a search", href: "/contact-us" },
    secondaryCta: { label: "See how we work", href: "/clients#process" },
    image: {
      src: "/images/network-abstract.jpg",
      alt: "Abstract visualisation of a molecular interaction network with glowing lime and cyan nodes",
    },
  },

  list: [
    {
      id: "retained",
      name: "Retained Search",
      kicker: "For the role you can't get wrong",
      summary:
        "A dedicated, milestone-based search for leadership and platform-critical hires. We map the entire viable market, not the available one, and we don't stop until the seat is filled.",
      bullets: [
        "Full market map delivered in week two",
        "Named-person approach across 40–80 targets",
        "Weekly written progress reporting",
        "Panel design, prep and facilitated debriefs",
        "Counter-offer defence and onboarding cover",
      ],
      bestFor: "C-suite, VP, Head of, founding scientist roles",
      icon: "retained",
      accent: "lime",
    },
    {
      id: "contingent",
      name: "Contingent Search",
      kicker: "Speed, without the sloppiness",
      summary:
        "No fee until you hire, but the same passive-sourcing method. Ideal when you need a senior bench scientist moving quickly and you'd rather pay on results.",
      bullets: [
        "Calibrated shortlist in ~27 days",
        "Passive candidates only — never a job board",
        "Compensation benchmarking included",
        "Two-stage screening: scientific and start-up fit",
        "90-day replacement guarantee",
      ],
      bestFor: "Senior Scientist, Principal Scientist, Team Lead",
      icon: "contingent",
      accent: "magenta",
    },
    {
      id: "toolkit",
      name: "Hiring Toolkit",
      kicker: "You drive, we hand you the map",
      summary:
        "For founders who want to run hiring in-house but not from a blank page. We build the infrastructure once and hand it over — job descriptions, scorecards, interview guides, the lot.",
      bullets: [
        "Internal JD with 3/6/12-month success metrics",
        "External posting written for humans",
        "Competency scorecards with behavioural anchors",
        "Structured interview guide per panel member",
        "Debrief facilitation training for your leads",
      ],
      bestFor: "Seed-stage teams building their first hiring engine",
      icon: "toolkit",
      accent: "cyan",
    },
    {
      id: "ats",
      name: "ATS & Scheduling Coordination",
      kicker: "The admin that quietly kills offers",
      summary:
        "We plug into your ATS and calendars and run the operational layer — booking, reminders, feedback chasing, stage hygiene — so no candidate ever waits nine days for an answer.",
      bullets: [
        "Calendly ↔ ATS sync with stage triggers",
        "Automated candidate reminders and prep notes",
        "Feedback nudges the moment interviews end",
        "Pipeline dashboards and funnel analytics",
        "Candidate experience audit each quarter",
      ],
      bestFor: "Teams hiring 4+ roles a year with no ops function",
      icon: "ats",
      accent: "amber",
    },
  ] satisfies Service[],

  process: {
    eyebrow: "The A–Z fail-proof process",
    headline: "Five steps. No black box.",
    body:
      "You'll always know which step we're on, what's coming next, and what we need from you. Every stage has a deliverable attached.",
    steps: [
      {
        id: "decode",
        step: "01",
        title: "Decode",
        body:
          "A 90-minute intake with founders, hiring manager and future teammates. We map the science, the stage, the gaps and the non-negotiables — then write the brief back to you for sign-off.",
        deliverable: "Role brief + success metrics",
      },
      {
        id: "map",
        step: "02",
        title: "Map",
        body:
          "We build a named-person market map: who could do this, where they sit, what they'd need to move, and what they cost. You see the whole viable talent pool before we send a single message.",
        deliverable: "Market map + comp benchmark",
      },
      {
        id: "engage",
        step: "03",
        title: "Engage",
        body:
          "Research-led outreach written for scientists, seeded through the KOL network where it helps. No templates, no 'I came across your profile'. Every approach references the actual work.",
        deliverable: "Weekly outreach reporting",
      },
      {
        id: "calibrate",
        step: "04",
        title: "Calibrate",
        body:
          "Two-stage screening — scientific depth, then start-up temperament — followed by a shortlist of three to five with written evidence against each competency. Panel scheduling handled end to end.",
        deliverable: "Shortlist + scorecards",
      },
      {
        id: "land",
        step: "05",
        title: "Land",
        body:
          "Offer strategy, counter-offer defence, resignation coaching and notice-period care. Then structured check-ins at weeks 2, 6 and 12 — because a signed offer is not a hire.",
        deliverable: "Onboarding + 90-day check-ins",
      },
    ] satisfies ProcessStep[],
  },

  faq: {
    eyebrow: "Questions, answered",
    headline: "The things founders ask on the first call.",
    items: [
      {
        id: "f1",
        q: "Why don't you use job boards?",
        a: "Because the people you want aren't on them. Job boards reach the actively-looking pool, which skews available rather than exceptional, and they cost your hiring manager weeks of screening time. We'd rather map the 41 people who could genuinely do the job and approach them properly.",
      },
      {
        id: "f2",
        q: "What does a search actually cost?",
        a: "Retained search is a percentage of first-year base, staged across kick-off, shortlist and start. Contingent is a single fee on hire with a 90-day replacement guarantee. The Hiring Toolkit is a fixed project fee, and coordination work is a monthly retainer. We'll give you exact numbers on the first call — no 'it depends'.",
      },
      {
        id: "f3",
        q: "How fast is fast?",
        a: "Median time to a calibrated shortlist is 27 days. Hard-to-fill roles — think Proteomics Bioinformatician — can run longer, and we'll tell you that up front rather than at week eight. Scheduling is never the bottleneck: candidates get booked within 24 hours.",
      },
      {
        id: "f4",
        q: "Do you only work with start-ups?",
        a: "Life Sciences start-ups are our whole world — seed through Series C, plus the occasional newly spun-out platform team. We're honest when a company has outgrown us; at that point you probably need an internal talent function, and we'll help you build it.",
      },
      {
        id: "f5",
        q: "What if the hire doesn't work out?",
        a: "Contingent placements carry a 90-day replacement guarantee. Retained searches include a six-month structured check-in programme, and if a placement fails inside that window we re-run the search at no additional fee. We'd rather fix it than invoice you again.",
      },
      {
        id: "f6",
        q: "Can you work alongside our internal recruiter?",
        a: "Gladly — some of our best work is as the specialist arm of a small in-house team. We'll take the roles that need passive sourcing and market mapping, hand over the toolkits and scorecards, and stay out of the roles your team can run alone.",
      },
    ] satisfies Faq[],
  },

  cta: {
    headline: "Got a role that's been open too long?",
    body:
      "Bring us the one that keeps you up at night. We'll map the market for it and tell you exactly what it will take — free, and with no obligation to use us.",
    primary: { label: "Talk to us", href: "/contact-us" },
    secondary: { label: "Read our story", href: "/about-us" },
  },
} as const;