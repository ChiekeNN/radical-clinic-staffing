import { seedCaseStudies, seedStats, seedTestimonials } from "@/content/seed";
import type { CaseStudy, Stat, Testimonial } from "@/content/types";

// Content is maintained in the repository; no database is needed at runtime.
export async function getStats(): Promise<Stat[]> {
  return seedStats;
}

export async function getCaseStudies(includeDrafts = false): Promise<CaseStudy[]> {
  return includeDrafts ? seedCaseStudies : seedCaseStudies.filter((item) => item.published);
}

export async function getTestimonials(_includeDrafts = false): Promise<Testimonial[]> {
  return seedTestimonials;
}
