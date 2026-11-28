export const home = {
  hero: {
    eyebrow: "Life Sciences Recruitment",
    headline: ["Your next breakthrough", "already has a job.", "We'll go get them."],
    lede:
      "The scientists who will define your start-up are not scrolling job boards at 11pm. They're at the bench, mid-experiment, perfectly happy. That's exactly who we recruit — and we've built the whole firm around reaching them.",
    primaryCta: { label: "Hire Talent", href: "/clients" },
    secondaryCta: { label: "Find a Role", href: "/candidates" },
    proof: [
      {
        title: "Passive sourcing only",
        body: "We approach people who aren't looking. That's where the top 5% live.",
        accent: "lime" as const,
      },
      {
        title: "Zero job boards",
        body: "No postings, no keyword soup, no 214 applicants you have to read.",
        accent: "magenta" as const,
      },
      {
        title: "20K+ KOL network",
        body: "Two decades of relationships with the people who cite each other.",
        accent: "cyan" as const,
      },
    ],
    ticker: [
      "Passive sourcing",
      "No job boards",
      "20K+ KOL network",
      "Biotech start-ups only",
      "A–Z fail-proof process",
      "Data-driven shortlists",
      "The start-up sparkle",
      "Cambridge, MA",
    ],
  },

  problem: {
    eyebrow: "The problem",
    headline: "Hiring the old way is like doing ground-breaking research with a microscope from the 1800s.",
    body: [
      "You can technically do it. You'll even see something. But you'll miss every structure that actually matters, and you'll spend a fortune in time proving a hypothesis you could have tested properly in a week.",
      "Post-and-pray recruitment is that microscope. It surfaces the people who are already looking — a pool that skews available, not exceptional — and it hands your hiring manager 200 CVs as a consolation prize. Meanwhile the scientist who would have transformed your platform is three benches away, quietly finishing a paper.",
    ],
    oldWay: {
      title: "The 1800s microscope",
      items: [
        "Post the role, wait, and hope",
        "214 applicants, 6 weeks of screening",
        "Keyword matching over scientific judgement",
        "Only reaches people already looking",
        "Feedback disappears into a black hole",
      ],
    },
    newWay: {
      title: "The Radical method",
      items: [
        "Map the 41 people who could actually do it",
        "Approach them with a research-led pitch",
        "Calibrated shortlist of 3–5 in ~27 days",
        "92% of placements were not looking",
        "Structured debriefs, feedback in 48 hours",
      ],
    },
  },

  approach: {
    eyebrow: "Our approach",
    headline: "We sequence your organisation's DNA before we recruit a single person.",
    body:
      "Every search starts inside your company, not inside a database. We interview founders, hiring managers and the people the new hire will sit next to, until we can describe your culture, your science and your next 18 months in your own words. Then we go and find the person who fits it.",
    pillars: [
      {
        id: "dna",
        title: "We decode your DNA",
        body:
          "A structured intake that maps your science, stage, funding runway and the specific gaps in the team — so the brief we take to market is the brief you'd write yourself at 2am.",
        icon: "helix" as const,
      },
      {
        id: "network",
        title: "An extensive, living network",
        body:
          "20,000+ key opinion leaders, PIs and bench scientists across Boston, the Bay, Basel and Cambridge UK. Real relationships, maintained between searches, not scraped from a search string.",
        icon: "network" as const,
      },
      {
        id: "process",
        title: "An A–Z fail-proof process",
        body:
          "Sourcing, outreach, screening, scheduling, panel prep, debrief facilitation, offer, counter-offer defence, onboarding. Every stage owned by us, so nothing falls between two inboxes.",
        icon: "process" as const,
      },
      {
        id: "data",
        title: "Data-driven insights",
        body:
          "Live market mapping, compensation benchmarking and funnel analytics. You'll know how many people can do this job, what they cost, and where they're sitting — before you commit.",
        icon: "chart" as const,
      },
      {
        id: "sparkle",
        title: "The start-up sparkle",
        body:
          "Big-company brilliance doesn't always survive a Series A. We screen for the specific temperament that thrives when the protocol is unwritten and the freezer breaks on a Sunday.",
        icon: "spark" as const,
      },
    ],
  },

  servicesPreview: {
    eyebrow: "What we do",
    headline: "Four ways to plug us in.",
    body:
      "Retained when the role is existential, contingent when you want speed, toolkit when you'd rather hire it yourself, coordination when the admin is eating your team alive.",
  },

  deiTeaser: {
    eyebrow: "Diversity, Equity & Inclusion",
    headline: "Quality first. Bias never.",
    body:
      "The best science comes from varied minds. DEI isn't a page on our website that we visit once a year — it's wired into sourcing strategy, panel design, scorecards and reporting on every single search we run.",
    stats: [
      { value: "30%", label: "of Life Sciences executives are women" },
      { value: "18%", label: "of board members are women" },
      { value: "13%", label: "of companies employ no people of colour" },
    ],
    cta: { label: "Read our DEI approach", href: "/diversity-equity-and-inclusion" },
  },

  testimonials: {
    eyebrow: "Peer review",
    headline: "What founders say when the pipettes are down.",
    note:
      "Placeholder testimonials — swap for approved client quotes before launch.",
  },

  bookCall: {
    eyebrow: "Book a call",
    headline: "Thirty minutes. No pitch deck. Just your hardest role.",
    body:
      "Tell us what you're trying to hire and we'll tell you — honestly — whether the market can support it, what it will cost, and how long it will take. If we're not the right firm for it, we'll say that too.",
    bullets: [
      "Live market map for your role",
      "Compensation benchmark, Boston and national",
      "A straight answer on timeline",
    ],
  },
} as const;