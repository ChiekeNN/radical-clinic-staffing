export const dei = {
  hero: {
    eyebrow: "Diversity, Equity & Inclusion",
    h1: "Quality First. Bias Never.",
    lede:
      "The best science comes from varied minds. Different training, different backgrounds, different instincts about which experiment to run next — that's not a nice-to-have, it's the mechanism. So DEI isn't a values page here; it's built into every search we run, from how we write the brief to how the panel scores the debrief.",
    image: {
      src: "/images/dei-panel.jpg",
      alt: "Overhead view of six diverse hands reaching across a shared table with lab notebooks and a microplate",
    },
  },

  stats: {
    eyebrow: "The state of play",
    headline: "Three numbers the industry keeps quietly living with.",
    items: [
      {
        value: "30%",
        label: "of Life Sciences executives are women",
        detail:
          "Roughly half the bench, less than a third of the leadership. The leak is not in the pipeline — it's in the promotion.",
        accent: "lime" as const,
      },
      {
        value: "18%",
        label: "of board members are women",
        detail:
          "The people setting strategy and approving hires look remarkably little like the people doing the science.",
        accent: "magenta" as const,
      },
      {
        value: "13%",
        label: "of companies employ no people of colour",
        detail:
          "Not 'few'. None. In an industry that talks about global health, that number deserves to be said out loud.",
        accent: "cyan" as const,
      },
    ],
  },

  definitions: {
    eyebrow: "The metaphor we use",
    headline: "Diversity is the guest list. Equity is the ride home. Inclusion is the dance floor.",
    body:
      "We borrowed the party metaphor because it survives contact with a boardroom. Everyone understands immediately why inviting people isn't the same as making them want to stay.",
    cards: [
      {
        letter: "D",
        word: "Diversity",
        metaphor: "Being invited to the party.",
        body:
          "Who's in the room. Different disciplines, institutions, nationalities, ethnicities, genders, ages, neurotypes and socio-economic routes into science. Necessary — and completely insufficient on its own.",
        accent: "lime" as const,
      },
      {
        letter: "E",
        word: "Equity",
        metaphor: "Making sure everyone can actually get there.",
        body:
          "Not identical treatment — proportionate treatment. Removing the specific barriers each person faces: unpaid internships, visa friction, inaccessible labs, referral-only hiring that quietly reproduces the same team.",
        accent: "magenta" as const,
      },
      {
        letter: "I",
        word: "Inclusion",
        metaphor: "Being asked to dance — and choosing the music.",
        body:
          "Whether people can speak, dissent, lead and be wrong without paying for it. Inclusion is what turns a diverse headcount into better experiments and better decisions.",
        accent: "cyan" as const,
      },
    ],
  },

  why: {
    eyebrow: "Why this matters",
    headline: "Four reasons we refuse to treat this as optional.",
    cards: [
      {
        id: "leadership-gap",
        title: "The Leadership Gap",
        body:
          "Women earn the majority of Life Sciences PhDs and hold under a third of executive seats. Talent isn't the constraint — the promotion machinery is. Every search we run puts forward a leadership slate that reflects the actual field, not the last decade of it.",
        stat: "30%",
        accent: "lime" as const,
      },
      {
        id: "representation",
        title: "The Representation Crisis",
        body:
          "13% of Life Sciences companies employ no people of colour at all. In hubs as diverse as Boston and Cambridge that is a sourcing failure, not a supply failure. We know where the talent is because we've spent years building relationships there.",
        stat: "13%",
        accent: "magenta" as const,
      },
      {
        id: "bias",
        title: "Bias Hides in Plain Sight",
        body:
          "It's in the 'culture fit' verdict, the name at the top of the CV, the university nobody in the room attended, and the referral that came from the founder's old lab. Structured questions and anchored scorecards are how you drag it into the light.",
        stat: "2×",
        accent: "cyan" as const,
      },
      {
        id: "retention",
        title: "Retention is the Real Test",
        body:
          "A diverse hire who leaves in eleven months has cost you money and cost them a career year. We track retention by cohort, not just headcount, and we tell clients when the data says the problem is the environment, not the pipeline.",
        stat: "12mo",
        accent: "amber" as const,
      },
    ],
  },

  whatWeDo: {
    eyebrow: "What we do",
    headline: "Two tracks, ten commitments, no vague pledges.",
    body:
      "One track builds the foundation for teams hiring inclusively for the first time. The other scales it once the basics are working. Most clients start at the top of the left column.",
    foundation: {
      title: "Building the Foundation",
      intro: "For teams putting the first real structure around inclusive hiring.",
      items: [
        {
          title: "A genuine passion for change",
          body:
            "We start by finding out whether leadership means it. Without that, everything below is theatre and we'd rather tell you now.",
        },
        {
          title: "Diverse interview panels",
          body:
            "We help you assemble panels that don't share one background — and coach members on structured, evidence-based questioning.",
        },
        {
          title: "DEI recruitment tools",
          body:
            "Anonymised screening, gender-decoded job descriptions, and anchored scorecards that make 'gut feel' impossible to submit.",
        },
        {
          title: "Diversity data audits",
          body:
            "A clear-eyed read of your funnel: who applies, who progresses, who gets offers, and exactly where the drop-off happens.",
        },
        {
          title: "Anonymous surveys & EEO data",
          body:
            "Candidate and employee sentiment gathered safely, benchmarked against EEO data so you can see the gap between intent and experience.",
        },
      ],
    },
    scaling: {
      title: "Scaling Inclusive Hiring",
      intro: "For teams whose foundations hold and who now want this at volume.",
      items: [
        {
          title: "Sponsorship & mentorship programmes",
          body:
            "Sponsorship, not just mentorship — someone senior spending political capital to move a person's career forward.",
        },
        {
          title: "Diverse network partnerships",
          body:
            "Sustained relationships with societies, HBCU programmes and professional networks, funded between searches rather than raided during them.",
        },
        {
          title: "Standardised interview questions",
          body:
            "One question set per competency, asked of every candidate, scored against the same anchors. Consistency is the cheapest bias intervention that exists.",
        },
        {
          title: "Identifying bottlenecks",
          body:
            "Stage-by-stage funnel analysis to find the exact point where under-represented candidates stop progressing — then fixing that stage specifically.",
        },
        {
          title: "Inclusive policies audit",
          body:
            "Parental leave, flexibility, visa support, lab accessibility, pay bands. Hiring diverse people into policies that push them out is an expensive hobby.",
        },
      ],
    },
  },

  journey: {
    eyebrow: "The DEI Journey",
    headline: "Five steps, repeated every search.",
    body:
      "This runs alongside our A–Z hiring process. It is not a separate workstream you can quietly drop when the quarter gets busy.",
    steps: [
      {
        id: "audit",
        step: "01",
        title: "Diversity Data Audit",
        body:
          "Baseline the current funnel and team composition. No judgement, just numbers — you can't improve a rate you've never measured.",
      },
      {
        id: "review",
        step: "02",
        title: "Job Description & Process Review",
        body:
          "Decode the language, strip the unnecessary credential filters, and check every stage for the assumptions that quietly narrow the field.",
      },
      {
        id: "sourcing",
        step: "03",
        title: "Diverse Sourcing Strategy",
        body:
          "Deliberate outreach beyond the usual networks, with a slate commitment agreed in writing before the search opens.",
      },
      {
        id: "framework",
        step: "04",
        title: "Structured Interview Framework",
        body:
          "Same competencies, same questions, same anchors, independent scoring submitted before the debrief opens. Bias hates a template.",
      },
      {
        id: "monitor",
        step: "05",
        title: "Monitor, Report & Improve",
        body:
          "Quarterly reporting on slate composition, progression and retention by cohort — and a specific change we're making next quarter because of it.",
      },
    ],
  },

  commitment: {
    eyebrow: "Our commitment",
    headline: "We publish our numbers, including the disappointing ones.",
    body:
      "Every quarter we review slate composition, progression rates and twelve-month retention across every search we've run. Where we fall short, we say so and change the method. Accountability that only appears when the numbers are good isn't accountability — it's marketing.",
  },

  ctas: [
    {
      id: "employers",
      title: "For Employers",
      body:
        "Let's audit your funnel, rebuild your scorecards and put a genuinely diverse slate in front of your panel — without lowering the bar by a millimetre.",
      cta: { label: "Start with an audit", href: "/contact-us" },
      accent: "lime" as const,
    },
    {
      id: "candidates",
      title: "For Candidates",
      body:
        "We'll tell you what a company's DEI data actually looks like before you interview — not what the careers page says it looks like.",
      cta: { label: "Join the network", href: "/candidates#register" },
      accent: "magenta" as const,
    },
  ],
} as const;