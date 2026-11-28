export const about = {
  hero: {
    eyebrow: "Our Story",
    headline: ["Built on moxie.", "Decoding success,", "one hire at a time."],
    lede:
      "Radical Clinic Staffing started with a stubborn observation: the best scientists in the world were being recruited by the worst process in the world. We decided to be the correction.",
    image: {
      src: "/images/lab-team.jpg",
      alt: "Three scientists in white coats in conversation around a bench in a bright biotech start-up laboratory",
    },
  },

  why: {
    eyebrow: "Why we exist",
    headline: "Small start-ups were getting stranded, and nobody was coming.",
    body: [
      "Early-stage founders told us the same story on repeat. They'd raise a seed round, open two critical roles, and receive a flood of subpar candidates from agencies who had clearly never read the science. The process being sold to them was designed for multinationals — volume funnels, competency frameworks written for 40,000-person organisations, and a fee structure that only made sense at scale.",
      "Meanwhile the big agencies chased the big names, because that's where the retainers are. A twelve-person start-up with a genuinely world-changing assay doesn't compete for that attention. So the founders who most needed brilliant people were the least likely to get them.",
      "We built Radical to invert that. Life Sciences only. Start-up only. Passive candidates only. No job boards, ever.",
    ],
    contrasts: [
      {
        them: "Volume funnels built for multinationals",
        us: "Named-person search built for a 12-person team",
      },
      {
        them: "Chasing the logo with the biggest retainer",
        us: "Chasing the science with the biggest upside",
      },
      {
        them: "Recruiters who can't read the abstract",
        us: "Recruiters who ask about your controls",
      },
      {
        them: "A shortlist of whoever applied",
        us: "A shortlist of whoever is best",
      },
    ],
  },

  caseStudies: {
    eyebrow: "Case studies",
    headline: "Five searches, five different problems, one method.",
    body:
      "Problem, solution, impact — no adjectives we can't evidence. Managed by our team in the admin console, so these stay current.",
  },

  mission: {
    eyebrow: "Our mission",
    headline: "To be the one-stop shop for biotech start-ups worldwide.",
    body:
      "We want every founder building something genuinely new to have somewhere to turn when they need the brains behind their innovations — and to find a partner who treats a seed-stage team with the same rigour a Big Pharma account gets. One firm, the whole hiring stack, from the first job description to the day the new hire stops needing us.",
    values: [
      {
        id: "moxie",
        title: "Moxie",
        body: "We cold-call Nobel laureates. Politely. But we do it.",
      },
      {
        id: "rigour",
        title: "Rigour",
        body: "If we can't evidence a claim, it doesn't leave the building.",
      },
      {
        id: "candour",
        title: "Candour",
        body: "We'll tell you when your comp band is fantasy. Early.",
      },
      {
        id: "care",
        title: "Care",
        body: "Candidates are people mid-career, not inventory.",
      },
    ],
  },

  dropUs: {
    eyebrow: "Drop us a line",
    headline: "Come find us in Cambridge — the coffee is decent and the whiteboard is always full.",
  },
} as const;