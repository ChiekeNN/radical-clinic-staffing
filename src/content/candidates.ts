/** PLACEHOLDER COPY — Candidates page. Flagged for client review. */
export const candidates = {
  reviewFlag:
    "Placeholder copy — written from the source site's structure. Please review and approve before launch.",

  hero: {
    eyebrow: "For Candidates",
    headline: ["You're not looking.", "That's rather the point."],
    lede:
      "We work with Life Sciences professionals who are perfectly happy where they are — right up until the moment somebody shows them something better. When that happens, we stay with you through interview prep, offer negotiation and onboarding, until you're settled and thriving.",
    primaryCta: { label: "Register with us", href: "/candidates#register" },
    secondaryCta: { label: "How we work with you", href: "/candidates#how" },
    image: {
      src: "/images/candidate-bench.jpg",
      alt: "A research scientist loading a pipette at a laboratory bench under teal and magenta rim lighting",
    },
    promises: [
      "Your CV is never sent anywhere without your written yes",
      "You'll always know the salary band before the first interview",
      "One recruiter, start to finish — no handoffs",
    ],
  },

  how: {
    eyebrow: "How we work with you",
    headline: "Support that doesn't stop at the offer letter.",
    body:
      "Most agencies disappear the second the fee clears. We think the first ninety days are the part that actually decides whether a move was right, so that's where we put a lot of the work.",
    stages: [
      {
        id: "discovery",
        step: "01",
        title: "A real conversation",
        body:
          "Thirty minutes on your science, your career trajectory and what would genuinely make you move. Not a screening call — a conversation. If nothing on our desk fits, we'll say so and stay in touch.",
        icon: "chat" as const,
      },
      {
        id: "match",
        step: "02",
        title: "Roles worth your time",
        body:
          "We only present roles we'd take ourselves. You get the funding position, the runway, the team's publication record and the honest reason the seat is open — before you decide whether to talk.",
        icon: "target" as const,
      },
      {
        id: "prep",
        step: "03",
        title: "Interview prep that's specific",
        body:
          "Who you're meeting, what they care about, the questions they asked the last three candidates, and how your work maps to their pipeline. Panel presentation? We'll rehearse it with you.",
        icon: "prep" as const,
      },
      {
        id: "offer",
        step: "04",
        title: "Offer negotiation, straight",
        body:
          "Live comp benchmarking for your level and city, equity modelled in plain English, and someone in your corner when the counter-offer lands. We negotiate for the package you'll be happy with in year three.",
        icon: "offer" as const,
      },
      {
        id: "onboarding",
        step: "05",
        title: "Onboarding and beyond",
        body:
          "Resignation coaching, notice-period support, then check-ins at weeks two, six and twelve. If something isn't right we'd rather know early and help fix it than find out on LinkedIn.",
        icon: "care" as const,
      },
    ],
  },

  disciplines: {
    eyebrow: "Where we place",
    headline: "The corners of Life Sciences we know by name.",
    items: [
      "Discovery Biology",
      "Assay Development",
      "Process Development",
      "Proteomics & Metabolomics",
      "Bioinformatics & Computational Biology",
      "Analytical Development",
      "CMC & Manufacturing",
      "Clinical Operations",
      "Regulatory Affairs",
      "Translational Medicine",
      "Medical Affairs",
      "Quality & Compliance",
    ],
  },

  form: {
    eyebrow: "Register",
    headline: "Join the network. Quietly.",
    body:
      "Send us your details and we'll keep you on the radar for roles that genuinely fit. No spam, no CV blasted to twelve companies, no recruiter calling your desk phone.",
    consentLabel:
      "I consent to Radical Clinic Staffing storing my details and contacting me about relevant Life Sciences roles. I can ask you to delete everything at any time.",
    successTitle: "You're in the network.",
    successBody:
      "We've got your details. A recruiter who actually understands your field will read them personally and be in touch — usually within two working days.",
    expertiseOptions: [
      "Discovery Biology",
      "Assay Development",
      "Process Development",
      "Proteomics & Metabolomics",
      "Bioinformatics & Computational Biology",
      "Analytical Development",
      "CMC & Manufacturing",
      "Clinical Operations",
      "Regulatory Affairs",
      "Translational Medicine",
      "Medical Affairs",
      "Quality & Compliance",
      "Something else entirely",
    ],
  },
} as const;