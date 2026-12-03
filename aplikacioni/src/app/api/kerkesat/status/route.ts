import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getSql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  const udhetariId = session?.user?.id;

  if (!udhetariId || !/^\d+$/.test(udhetariId)) {
    return NextResponse.json({ error: "Duhet te kycesh." }, { status: 401 });
  }

  const udhetimiId = Number(request.nextUrl.searchParams.get("udhetimiId"));
  if (!Number.isInteger(udhetimiId) || udhetimiId <= 0) {
    return NextResponse.json({ error: "Udhetimi nuk eshte valid." }, { status: 400 });
  }

  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id::text AS id, statusi
      FROM kerkesat
      WHERE udhetimi_id = ${udhetimiId}
        AND udhetari_id = ${udhetariId}
      LIMIT 1
    `;
    return NextResponse.json(rows[0] ?? null, {
      headers: { "Cache-Control": "no-store, no-cache" },
    });
  } catch (error) {
    console.error("Gabim ne leximin e statusit:", error);
    return NextResponse.json({ error: "Nuk mund te lexohet statusi." }, { status: 500 });
  }
}
