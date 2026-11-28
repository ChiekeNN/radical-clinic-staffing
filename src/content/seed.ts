import type { CaseStudy, Stat, Testimonial } from "./types";

/**
 * Seed records. These are loaded into Postgres on first boot and are also used
 * as a graceful fallback if the database is unreachable, so the marketing site
 * never renders an empty band.
 */

export const seedStats: Stat[] = [
  {
    id: "kol-network",
    value: 20,
    suffix: "K+",
    label: "KOL network",
    detail:
      "Key opinion leaders, principal investigators and bench scientists we can actually reach on a first-name basis.",
    accent: "lime",
  },
  {
    id: "passive",
    value: 92,
    suffix: "%",
    label: "Passive candidates",
    detail:
      "Of the people we place, this share were not looking. They were busy doing science until we called.",
    accent: "magenta",
  },
  {
    id: "days",
    value: 27,
    label: "Days to shortlist",
    detail:
      "Median time from kick-off call to a calibrated shortlist of three to five genuinely interested people.",
    accent: "cyan",
  },
  {
    id: "retention",
    value: 96,
    suffix: "%",
    label: "12-month retention",
    detail:
      "Hires still thriving a year in. We stay close through onboarding, so surprises surface early.",
    accent: "amber",
  },
];

export const seedTestimonials: Testimonial[] = [
  {
    id: "t-1",
    quote:
      "We had a Proteomics Bioinformatician role open for seven months. Radical found someone who wasn't looking, wasn't on any job board, and started six weeks later. They are still here, and they are brilliant.",
    name: "Dr. Naomi Adeyemi",
    role: "Co-founder & CSO",
    company: "Helix Therapeutics",
    initials: "NA",
  },
  {
    id: "t-2",
    quote:
      "Every other agency sent us the same six CVs recycled from a keyword search. Radical sent us three people who each made us rethink the role. That is a completely different sport.",
    name: "Marcus Feld",
    role: "VP People",
    company: "Northline Bio",
    initials: "MF",
  },
  {
    id: "t-3",
    quote:
      "The interview scorecards alone were worth it. Our panel finally argued about evidence instead of vibes, and we stopped losing candidates to a four-week feedback silence.",
    name: "Priya Raghunathan",
    role: "Head of R&D",
    company: "Cadence Diagnostics",
    initials: "PR",
  },
  {
    id: "t-4",
    quote:
      "As a candidate I expected a CV ping-pong. Instead I got prep notes, a straight read on comp, and a check-in three months after I started. Nobody does that.",
    name: "Tomás Oliveira",
    role: "Senior Scientist, Assay Development",
    company: "Placed in 2024",
    initials: "TO",
  },
];

export const seedCaseStudies: CaseStudy[] = [
  {
    id: "cs-1",
    slug: "passive-over-job-boards",
    title: "The job board gave us 214 applicants and zero hires",
    tag: "Sourcing",
    problem:
      "A Series A cell therapy start-up posted a Senior Process Development Scientist role and drowned. Two hundred and fourteen applicants, most of them keyword-matched, none of them with the tangential-flow filtration depth the team needed. Six weeks of screening produced nothing but calendar debt.",
    solution:
      "We closed the posting and rebuilt the search around a passive-candidate map: 41 named scientists across nine competing programmes, approached with a research-led pitch written by someone who understood the science. Every sourced name entered the same optimised funnel — no side doors, no favouritism.",
    impact:
      "A calibrated shortlist of four in 19 days. Two made it to final panel, one accepted, and the hiring manager stopped screening CVs entirely. 100% of the candidates in the funnel came from our sourcing, not an inbox.",
    metric: "100%",
    metricLabel: "of funnel sourced, not applied",
    published: true,
  },
  {
    id: "cs-2",
    slug: "candidate-score-sheets",
    title: "A panel that argued about evidence, not vibes",
    tag: "Tooling",
    problem:
      "Four interviewers, four different mental models of 'great'. Debriefs ran long, drifted into gut feel, and consistently over-rewarded candidates who interviewed well rather than candidates who could run the lab. Two strong hires were talked out of by the loudest voice in the room.",
    solution:
      "We built a competency scorecard inside their ATS: five weighted competencies, behavioural anchors per level, and a hard rule that scores are submitted before the debrief opens. Then we facilitated the first three debriefs ourselves to model the behaviour.",
    impact:
      "Debrief time dropped from 75 minutes to 30. Score variance between interviewers fell by half, and the panel's top-scored candidate became their highest-performing hire of the year.",
    metric: "2.5×",
    metricLabel: "faster, sharper debriefs",
    published: true,
  },
  {
    id: "cs-3",
    slug: "proteomics-bioinformatician",
    title: "The Proteomics Bioinformatician nobody could find",
    tag: "Hard-to-fill",
    problem:
      "Mass-spec proteomics plus production-grade Python plus comfort in a wet-lab-adjacent start-up: a Venn diagram with roughly nine people in it, all of them employed, none of them applying. The role had been open for seven months and the board was asking questions.",
    solution:
      "We ran a targeted LinkedIn marketing campaign built around the actual dataset the hire would own, seeded it through 30 KOLs in the proteomics community, and let the science do the recruiting. Three warm inbound conversations followed; one of them referred a former collaborator who had never once opened a job board.",
    impact:
      "Offer accepted in 34 days from campaign launch. The referral hire rebuilt their pipeline in the first quarter and has since referred two more scientists into the team.",
    metric: "34",
    metricLabel: "days from launch to accepted offer",
    published: true,
  },
  {
    id: "cs-4",
    slug: "hiring-alignment-toolkit",
    title: "Two job descriptions, one truth",
    tag: "Alignment",
    problem:
      "The internal job description said one thing, the external posting said another, and the interview guide was a list of questions somebody wrote on a train. Candidates met three versions of the same role and reasonably concluded the company did not know what it wanted.",
    solution:
      "We ran a 90-minute alignment session with the founder, the hiring manager and the first team member the hire would manage. Out of it came an internal JD with real success metrics at 3, 6 and 12 months, an external posting written for humans, and a structured interview guide mapped to both.",
    impact:
      "Offer-acceptance rate went from 50% to 89% across the next nine hires, because candidates finally heard one consistent story from first call to offer letter.",
    metric: "89%",
    metricLabel: "offer acceptance, up from 50%",
    published: true,
  },
  {
    id: "cs-5",
    slug: "workflow-automation",
    title: "Calendly and the ATS finally spoke to each other",
    tag: "Operations",
    problem:
      "Scheduling was a human relay race: recruiter emails candidate, candidate replies with three slots, recruiter checks four calendars, panel reschedules, candidate waits nine days and takes another offer. The bottleneck was never talent. It was admin.",
    solution:
      "We wired Calendly into their ATS with stage-triggered booking links, automated reminders, and feedback nudges that fire the moment an interview ends. Debrief scheduling became a single click, and no candidate sat in silence for more than 48 hours.",
    impact:
      "Time-to-schedule fell from nine days to under 24 hours, no-show rates halved, and the talent team got roughly a day a week back for actual conversations.",
    metric: "<24h",
    metricLabel: "candidate time-to-schedule",
    published: true,
  },
];