import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Keeps the free Supabase database from pausing for a week of no use (Carter, 2026-12-14). A GitHub Action calls this
 * once a day; it asks the database one tiny question (how many ranches) and answers only "ok" - no records, no counts.
 */
export async function GET() {
  try {
    await prisma.organization.count();
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
