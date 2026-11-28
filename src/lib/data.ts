import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { caseStudies, stats, testimonials } from "@/db/schema";
import {
  seedCaseStudies,
  seedStats,
  seedTestimonials,
} from "@/content/seed";
import type { CaseStudy, Stat, Testimonial } from "@/content/types";

/**
 * Read helpers with two safety nets:
 *  1. tables are seeded from content/seed.ts the first time they're read;
 *  2. if Postgres is unreachable the marketing site falls back to the same
 *     seed data, so a band never renders empty.
 */

let seeding: Promise<void> | null = null;

async function ensureSeeded() {
  seeding ??= (async () => {
    const [existingStats, existingCases, existingQuotes] = await Promise.all([
      db.select({ id: stats.id }).from(stats).limit(1),
      db.select({ id: caseStudies.id }).from(caseStudies).limit(1),
      db.select({ id: testimonials.id }).from(testimonials).limit(1),
    ]);

    if (existingStats.length === 0) {
      await db.insert(stats).values(
        seedStats.map((s, i) => ({
          key: s.id,
          value: s.value,
          prefix: s.prefix ?? "",
          suffix: s.suffix ?? "",
          label: s.label,
          detail: s.detail,
          accent: s.accent,
          sortOrder: i,
        })),
      );
    }
    if (existingCases.length === 0) {
      await db.insert(caseStudies).values(
        seedCaseStudies.map((c, i) => ({
          slug: c.slug,
          title: c.title,
          tag: c.tag,
          problem: c.problem,
          solution: c.solution,
          impact: c.impact,
          metric: c.metric,
          metricLabel: c.metricLabel,
          published: c.published,
          sortOrder: i,
        })),
      );
    }
    if (existingQuotes.length === 0) {
      await db.insert(testimonials).values(
        seedTestimonials.map((t, i) => ({
          quote: t.quote,
          name: t.name,
          role: t.role,
          company: t.company,
          initials: t.initials,
          published: true,
          sortOrder: i,
        })),
      );
    }
  })().catch((error) => {
    seeding = null;
    throw error;
  });

  return seeding;
}

export async function getStats(): Promise<Stat[]> {
  try {
    await ensureSeeded();
    const rows = await db.select().from(stats).orderBy(asc(stats.sortOrder));
    return rows.map((r) => ({
      id: r.key,
      value: r.value,
      prefix: r.prefix || undefined,
      suffix: r.suffix || undefined,
      label: r.label,
      detail: r.detail,
      accent: (r.accent as Stat["accent"]) ?? "lime",
    }));
  } catch (error) {
    console.error("[data:getStats]", error);
    return seedStats;
  }
}

export async function getCaseStudies(
  includeDrafts = false,
): Promise<CaseStudy[]> {
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(caseStudies)
      .orderBy(asc(caseStudies.sortOrder));
    return rows
      .filter((r) => includeDrafts || r.published)
      .map((r) => ({
        id: String(r.id),
        slug: r.slug,
        title: r.title,
        tag: r.tag,
        problem: r.problem,
        solution: r.solution,
        impact: r.impact,
        metric: r.metric,
        metricLabel: r.metricLabel,
        published: r.published,
      }));
  } catch (error) {
    console.error("[data:getCaseStudies]", error);
    return seedCaseStudies;
  }
}

export async function getTestimonials(
  includeDrafts = false,
): Promise<Testimonial[]> {
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(testimonials)
      .orderBy(asc(testimonials.sortOrder));
    return rows
      .filter((r) => includeDrafts || r.published)
      .map((r) => ({
        id: String(r.id),
        quote: r.quote,
        name: r.name,
        role: r.role,
        company: r.company,
        initials:
          r.initials ||
          r.name
            .split(" ")
            .map((p) => p[0])
            .join("")
            .slice(0, 2)
            .toUpperCase(),
      }));
  } catch (error) {
    console.error("[data:getTestimonials]", error);
    return seedTestimonials;
  }
}

export async function setStatValue(key: string, value: number) {
  await db
    .update(stats)
    .set({ value, updatedAt: new Date() })
    .where(eq(stats.key, key));
}