import { NextResponse } from "next/server";
import { asc, desc } from "drizzle-orm";
import { db } from "@/db";
import {
  candidateRegistrations,
  caseStudies,
  contactMessages,
  newsletterSubscribers,
  stats,
  testimonials,
} from "@/db/schema";
import { requireSession } from "@/lib/auth";
import {
  caseStudySchema,
  fieldErrors,
  statSchema,
  testimonialSchema,
} from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const READ: Record<string, () => Promise<unknown[]>> = {
  messages: () =>
    db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)),
  candidates: () =>
    db
      .select()
      .from(candidateRegistrations)
      .orderBy(desc(candidateRegistrations.createdAt)),
  subscribers: () =>
    db
      .select()
      .from(newsletterSubscribers)
      .orderBy(desc(newsletterSubscribers.createdAt)),
  "case-studies": () =>
    db.select().from(caseStudies).orderBy(asc(caseStudies.sortOrder)),
  stats: () => db.select().from(stats).orderBy(asc(stats.sortOrder)),
  testimonials: () =>
    db.select().from(testimonials).orderBy(asc(testimonials.sortOrder)),
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ collection: string }> },
) {
  if (!(await requireSession())) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const { collection } = await params;
  const reader = READ[collection];
  if (!reader) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }
  try {
    return NextResponse.json({ ok: true, rows: await reader() });
  } catch (error) {
    console.error("[admin:get]", error);
    return NextResponse.json(
      { ok: false, message: "Database unavailable" },
      { status: 503 },
    );
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ collection: string }> },
) {
  if (!(await requireSession())) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const { collection } = await params;
  const body = (await request.json().catch(() => ({}))) as unknown;

  try {
    if (collection === "case-studies") {
      const parsed = caseStudySchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, errors: fieldErrors(parsed.error) },
          { status: 400 },
        );
      }
      const [row] = await db
        .insert(caseStudies)
        .values({ ...parsed.data, sortOrder: 99 })
        .returning();
      return NextResponse.json({ ok: true, row });
    }

    if (collection === "stats") {
      const parsed = statSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, errors: fieldErrors(parsed.error) },
          { status: 400 },
        );
      }
      const [row] = await db
        .insert(stats)
        .values({ ...parsed.data, sortOrder: 99 })
        .returning();
      return NextResponse.json({ ok: true, row });
    }

    if (collection === "testimonials") {
      const parsed = testimonialSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, errors: fieldErrors(parsed.error) },
          { status: 400 },
        );
      }
      const initials = parsed.data.name
        .split(" ")
        .map((p) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
      const [row] = await db
        .insert(testimonials)
        .values({ ...parsed.data, initials, sortOrder: 99 })
        .returning();
      return NextResponse.json({ ok: true, row });
    }

    return NextResponse.json({ ok: false }, { status: 404 });
  } catch (error) {
    console.error("[admin:post]", error);
    return NextResponse.json(
      { ok: false, message: "Could not save — check for a duplicate key." },
      { status: 400 },
    );
  }
}