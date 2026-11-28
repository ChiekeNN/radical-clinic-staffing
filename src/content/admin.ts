export const adminHint =
  "Demo mode: ADMIN_EMAIL / ADMIN_PASSWORD are not set, so the console accepts admin@radicalclinicstaffing.com with the password radical-molecule. Set both environment variables before deploying.";

export const adminCopy = {
  title: "Radical Console",
  subtitle: "Submissions & site content",
  collections: [
    { key: "overview", label: "Overview" },
    { key: "messages", label: "Messages" },
    { key: "candidates", label: "Candidates" },
    { key: "subscribers", label: "Subscribers" },
    { key: "case-studies", label: "Case studies" },
    { key: "stats", label: "Stats" },
    { key: "testimonials", label: "Testimonials" },
  ],
  empty: {
    messages: "No enquiries yet. They'll appear here the moment the form fires.",
    candidates: "No candidate registrations yet.",
    subscribers: "No newsletter subscribers yet.",
    "case-studies": "No case studies. Add the first one.",
    stats: "No stats configured.",
    testimonials: "No testimonials yet.",
  } as Record<string, string>,
} as const;