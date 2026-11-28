import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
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
  caseStudyPatchSchema,
  definedOnly,
  fieldErrors,
  statPatchSchema,
  testimonialPatchSchema,
} from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ collection: string; id: string }> };

export async function PATCH(request: Request, { params }: Ctx) {
  if (!(await requireSession())) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const { collection, id } = await params;
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const body = (await request.json().catch(() => ({}))) as Record<
    string,
    unknown
  >;

  try {
    if (collection === "case-studies") {
      const parsed = caseStudyPatchSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, errors: fieldErrors(parsed.error) },
          { status: 400 },
        );
      }
      const [row] = await db
        .update(caseStudies)
        .set({ ...definedOnly(parsed.data), updatedAt: new Date() })
        .where(eq(caseStudies.id, numericId))
        .returning();
      return NextResponse.json({ ok: true, row });
    }

    if (collection === "stats") {
      const parsed = statPatchSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, errors: fieldErrors(parsed.error) },
          { status: 400 },
        );
      }
      const [row] = await db
        .update(stats)
        .set({ ...definedOnly(parsed.data), updatedAt: new Date() })
        .where(eq(stats.id, numericId))
        .returning();
      return NextResponse.json({ ok: true, row });
    }

    if (collection === "testimonials") {
      const parsed = testimonialPatchSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, errors: fieldErrors(parsed.error) },
          { status: 400 },
        );
      }
      const [row] = await db
        .update(testimonials)
        .set({ ...definedOnly(parsed.data), updatedAt: new Date() })
        .where(eq(testimonials.id, numericId))
        .returning();
      return NextResponse.json({ ok: true, row });
    }

    if (collection === "messages") {
      const [row] = await db
        .update(contactMessages)
        .set({ status: String(body.status ?? "reviewed") })
        .where(eq(contactMessages.id, numericId))
        .returning();
      return NextResponse.json({ ok: true, row });
    }

    if (collection === "candidates") {
      const [row] = await db
        .update(candidateRegistrations)
        .set({ status: String(body.status ?? "reviewed") })
        .where(eq(candidateRegistrations.id, numericId))
        .returning();
      return NextResponse.json({ ok: true, row });
    }

    if (collection === "subscribers") {
      const [row] = await db
        .update(newsletterSubscribers)
        .set({ active: Boolean(body.active) })
        .where(eq(newsletterSubscribers.id, numericId))
        .returning();
      return NextResponse.json({ ok: true, row });
    }

    return NextResponse.json({ ok: false }, { status: 404 });
  } catch (error) {
    console.error("[admin:patch]", error);
    return NextResponse.json(
      { ok: false, message: "Update failed" },
      { status: 400 },
    );
  }
}

export async function DELETE(_request: Request, { params }: Ctx) {
  if (!(await requireSession())) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const { collection, id } = await params;
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  try {
    if (collection === "case-studies") {
      await db.delete(caseStudies).where(eq(caseStudies.id, numericId));
    } else if (collection === "stats") {
      await db.delete(stats).where(eq(stats.id, numericId));
    } else if (collection === "testimonials") {
      await db.delete(testimonials).where(eq(testimonials.id, numericId));
    } else if (collection === "messages") {
      await db.delete(contactMessages).where(eq(contactMessages.id, numericId));
    } else if (collection === "candidates") {
      await db
        .delete(candidateRegistrations)
        .where(eq(candidateRegistrations.id, numericId));
    } else if (collection === "subscribers") {
      await db
        .delete(newsletterSubscribers)
        .where(eq(newsletterSubscribers.id, numericId));
    } else {
      return NextResponse.json({ ok: false }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[admin:delete]", error);
    return NextResponse.json(
      { ok: false, message: "Delete failed" },
      { status: 400 },
    );
  }
}