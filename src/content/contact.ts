export const contact = {
  hero: {
    eyebrow: "Contact Us",
    headline: ["Say hello.", "We're friendly.", "Slightly nerdy."],
    lede:
      "Whether you're a founder with an impossible role or a scientist who's mildly curious, the first conversation is the same: honest, specific and free of pitch decks.",
  },

  form: {
    eyebrow: "Send a message",
    headline: "Tell us what you're working on.",
    body:
      "One form, two audiences. Pick which one you are and we'll route you to the right human — usually the same day.",
    consentLabel:
      "I consent to Radical Clinic Staffing storing these details so they can reply to me.",
    successTitle: "Message received.",
    successBody:
      "Thanks — it's landed with a real person, not a shared inbox nobody reads. Expect a reply within one working day.",
  },

  cards: [
    {
      id: "office",
      title: "Our Office",
      icon: "pin" as const,
      accent: "lime" as const,
      lines: ["130 Bishop Allen Dr, 5th Floor", "Cambridge, MA 02139"],
      note: "Kendall Square — five minutes from the Red Line.",
    },
    {
      id: "phone",
      title: "Call Us",
      icon: "phone" as const,
      accent: "magenta" as const,
      lines: ["(508) 204-5805"],
      note: "Mon–Fri, 9am–6pm EST",
    },
    {
      id: "email",
      title: "Email Us",
      icon: "mail" as const,
      accent: "cyan" as const,
      lines: ["hello@radicalclinicstaffing.com"],
      note: "Replies within one working day.",
    },
  ],

  map: {
    title: "Find us in Cambridge",
    body:
      "We're on the fifth floor at 130 Bishop Allen Dr. Buzz the intercom, or message us and we'll come down.",
  },

  booking: {
    eyebrow: "Book a call",
    headline: "Grab thirty minutes in the diary.",
    body:
      "Prefer to skip the email tennis? Pick a slot and we'll bring a market map for your hardest role.",
  },
} as const;

export const privacy = {
  title: "Privacy Policy",
  updated: "Last updated: 12 February 2026",
  intro:
    "We collect the minimum we need to do our job well, we tell you exactly what that is, and we delete it when you ask. No data brokerage, no selling lists, no dark patterns.",
  sections: [
    {
      id: "who",
      heading: "Who we are",
      body: [
        "Radical Clinic Staffing is a Life Sciences recruitment firm based at 130 Bishop Allen Dr, 5th Floor, Cambridge, MA 02139. For the purposes of data protection law we are the controller of the personal data described in this policy.",
        "Questions, requests or complaints: hello@radicalclinicstaffing.com, or call (508) 204-5805, Mon–Fri, 9am–6pm EST.",
      ],
    },
    {
      id: "collect",
      heading: "What we collect",
      body: [
        "Contact form submissions: your name, email address, phone number, whether you are a start-up or a candidate, and the message you write to us. You may optionally attach a CV.",
        "Candidate registrations: your name, email, phone, LinkedIn profile, area of expertise and an uploaded CV (PDF, DOC or DOCX, up to 5MB).",
        "Newsletter subscriptions: your email address and the date you subscribed.",
        "Technical data: standard server logs including IP address and user agent, used for rate limiting and abuse prevention. We do not build advertising profiles.",
      ],
    },
    {
      id: "why",
      heading: "Why we hold it",
      body: [
        "To respond to your enquiry, to represent you for roles you have agreed to be considered for, to send you the newsletter you asked for, and to meet our legal obligations as a recruitment business.",
        "We rely on your consent for candidate registrations and marketing, and on legitimate interest to reply to enquiries you initiate. You can withdraw consent at any time without affecting anything that happened before.",
      ],
    },
    {
      id: "sharing",
      heading: "Who we share it with",
      body: [
        "We never send your CV to a company without your explicit, per-role written permission. When you agree to be put forward, we share only what that client needs to make a decision.",
        "Our processors include our database host, our transactional email provider (Resend) and our bot-protection provider (Cloudflare Turnstile). Each is bound by contract and processes data only on our instructions.",
        "We do not sell personal data. Ever. It would also be a terrible business model.",
      ],
    },
    {
      id: "retention",
      heading: "How long we keep it",
      body: [
        "Enquiries that don't become a working relationship: 12 months. Candidate registrations: 24 months from your last meaningful contact with us, after which we ask whether you'd like to stay in the network. Placement records: seven years, because tax and employment law require it.",
      ],
    },
    {
      id: "rights",
      heading: "Your rights",
      body: [
        "You can ask for a copy of your data, ask us to correct it, ask us to delete it, object to our processing, or ask us to restrict it. Email hello@radicalclinicstaffing.com and we'll action it within 30 days — usually much faster.",
        "If you're unhappy with how we've handled something, tell us first and we'll try to fix it. You also have the right to complain to your local data protection authority.",
      ],
    },
    {
      id: "cookies",
      heading: "Cookies",
      body: [
        "We use strictly necessary cookies for site security and, if you're a member of staff, to keep you signed in to the admin area. We do not use advertising or cross-site tracking cookies.",
      ],
    },
  ],
} as const;

export const notFound = {
  code: "404",
  headline: "Sample not found.",
  body:
    "This well came back empty. Either the page moved, the link decayed, or our CMS had a contamination event. Let's get you back to something with a result in it.",
  links: [
    { label: "Back to Home", href: "/" },
    { label: "Our Services", href: "/clients" },
    { label: "For Candidates", href: "/candidates" },
    { label: "Contact Us", href: "/contact-us" },
  ],
} as const;