export type NavItem = { label: string; href: string };

export const siteConfig = {
  name: "Radical Clinic Staffing",
  shortName: "Radical",
  tagline: "Life Sciences recruitment with moxie",
  description:
    "Radical Clinic Staffing is a Life Sciences recruitment firm built for biotech start-ups. We source passive candidates, we skip the job boards entirely, and we tap a 20,000+ KOL network to find the brains behind your next breakthrough.",
  url: "https://www.radicalclinicstaffing.com",
  locale: "en_US",
  founded: "2021",
  contact: {
    office: {
      line1: "130 Bishop Allen Dr, 5th Floor",
      line2: "Cambridge, MA 02139",
      mapsQuery: "130+Bishop+Allen+Dr+Cambridge+MA+02139",
    },
    phone: "(508) 204-5805",
    phoneHref: "tel:+15082045805",
    hours: "Mon–Fri, 9am–6pm EST",
    email: "hello@radicalclinicstaffing.com",
    emailHref: "mailto:hello@radicalclinicstaffing.com",
    bookingUrl: "https://calendly.com/radicalclinicstaffing/intro",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Services", href: "/clients" },
    { label: "Candidates", href: "/candidates" },
    { label: "DEI", href: "/diversity-equity-and-inclusion" },
    { label: "Contact Us", href: "/contact-us" },
  ] satisfies NavItem[],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/radicalclinicstaffing", handle: "/radicalclinicstaffing" },
    { label: "X", href: "https://x.com/radicalstaffing", handle: "@radicalstaffing" },
    { label: "Instagram", href: "https://www.instagram.com/radicalclinicstaffing", handle: "@radicalclinicstaffing" },
  ],
  footerBlurb:
    "We decode the hiring genome for biotech start-ups — passive sourcing, zero job boards, and a KOL network 20,000 strong. Science is hard. Finding the people who make it happen shouldn't be.",
  cta: { label: "Book a Call", href: "/contact-us#book" },
} as const;

export type SiteConfig = typeof siteConfig;