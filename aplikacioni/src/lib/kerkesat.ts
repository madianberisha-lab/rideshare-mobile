import "server-only";

import { getSql } from "@/lib/db";

export type Kerkese = {
  id: string;
  udhetimi_id: number;
  udhetari_id: string;
  udhetari: string;
  statusi: "ne_pritje" | "pranuar" | "refuzuar";
  krijuar_me: string;
};

export async function lexoKerkesatPerUdhetim(
  udhetimiId: number
): Promise<Kerkese[]> {
  const sql = getSql();

  const rows = await sql`
    SELECT
      k.id::text AS id,
      k.udhetimi_id,
      k.udhetari_id,
      p.emri AS udhetari,
      k.statusi,
      k.krijuar_me::text AS krijuar_me
    FROM kerkesat k
    INNER JOIN profilet p
      ON p.github_id = k.udhetari_id
    WHERE k.udhetimi_id = ${udhetimiId}
    ORDER BY k.krijuar_me DESC
  `;

  return rows as Kerkese[];
}
