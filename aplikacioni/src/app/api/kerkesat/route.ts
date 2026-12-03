import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getSql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getServerSession(authOptions);
  const shoferId = session?.user?.id;

  if (!shoferId || !/^\d+$/.test(shoferId)) {
    return NextResponse.json({ error: "Duhet te kycesh." }, { status: 401 });
  }

  try {
    const sql = getSql();
    const rows = await sql`
      SELECT
        k.id::text AS id,
        k.udhetimi_id,
        k.udhetari_id,
        p.emri AS udhetari,
        k.statusi,
        k.krijuar_me::text AS krijuar_me,
        u.nisja,
        u.destinacioni,
        u.vende
      FROM kerkesat k
      INNER JOIN profilet p ON p.github_id = k.udhetari_id
      INNER JOIN udhetimet u ON u.id = k.udhetimi_id
      WHERE u.shofer_id = ${shoferId}
      ORDER BY k.krijuar_me DESC
    `;

    return NextResponse.json(rows, {
      headers: { "Cache-Control": "no-store, no-cache" },
    });
  } catch (error) {
    console.error("Gabim ne leximin e kerkesave:", error);
    return NextResponse.json({ error: "Nuk mund te lexohen kerkesat." }, { status: 500 });
  }
}