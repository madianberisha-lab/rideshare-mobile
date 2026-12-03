"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { authOptions } from "@/lib/auth";
import { getSql } from "@/lib/db";

type Rezultat = {
  ok: boolean;
  mesazhi: string;
};

async function perdoruesiAktual() {
  const session = await getServerSession(authOptions);
  const id = session?.user?.id;

  if (!id || !/^\d+$/.test(id)) return null;

  return {
    id,
    emri: session.user.name ?? "Perdorues",
  };
}

export async function dergoKerkesen(udhetimiId: number): Promise<Rezultat> {
  const perdoruesi = await perdoruesiAktual();

  if (!perdoruesi) {
    return { ok: false, mesazhi: "Duhet te kycesh fillimisht." };
  }

  if (!Number.isInteger(udhetimiId) || udhetimiId <= 0) {
    return { ok: false, mesazhi: "Udhetimi nuk eshte valid." };
  }

  try {
    const sql = getSql();

    await sql`
      INSERT INTO profilet (github_id, emri)
      VALUES (${perdoruesi.id}, ${perdoruesi.emri})
      ON CONFLICT (github_id) DO NOTHING
    `;

    const kerkesaExiston = await sql`
      SELECT id
      FROM kerkesat
      WHERE udhetimi_id = ${udhetimiId}
        AND udhetari_id = ${perdoruesi.id}
    `;

    if (kerkesaExiston.length) {
      return { ok: true, mesazhi: "Kerkesa existon." };
    }

    const rows = await sql`
      INSERT INTO kerkesat (udhetimi_id, udhetari_id)
      SELECT u.id, ${perdoruesi.id}
      FROM udhetimet u
      WHERE u.id = ${udhetimiId}
        AND u.vende > 0
        AND u.shofer_id IS NOT NULL
        AND u.shofer_id <> ${perdoruesi.id}
      ON CONFLICT (udhetimi_id, udhetari_id) DO NOTHING
      RETURNING id
    `;

    if (!rows.length) {
      return {
        ok: false,
        mesazhi: "Nuk mund te dergohet kerkesa. Kontrollo vendet ose shoferin.",
      };
    }

    revalidatePath(`/udhetimi/${udhetimiId}`);
    revalidatePath(`/udhetimi/${udhetimiId}/kerkesa`);
    revalidatePath("/panel");

    return { ok: true, mesazhi: "Kerkesa u dergua me sukses." };
  } catch (error) {
    console.error("Gabim ne dergimin e kerkeses:", error);
    return { ok: false, mesazhi: "Nuk u dergua kerkesa. Provo perseri." };
  }
}

export async function pranoKerkesen(kerkesaId: string): Promise<Rezultat> {
  const perdoruesi = await perdoruesiAktual();

  if (!perdoruesi) {
    return { ok: false, mesazhi: "Duhet te kycesh fillimisht." };
  }

  if (!/^\d+$/.test(kerkesaId)) {
    return { ok: false, mesazhi: "Kerkesa nuk eshte valide." };
  }

  try {
    const sql = getSql();

    const rows = await sql`
      WITH kerkesa_e_bllokuar AS (
        SELECT id, udhetimi_id
        FROM kerkesat
        WHERE id = ${kerkesaId}
          AND statusi = 'ne_pritje'
        FOR UPDATE
      ),
      udhetimi_ndryshuar AS (
        UPDATE udhetimet u
        SET vende = u.vende - 1
        FROM kerkesa_e_bllokuar k
        WHERE u.id = k.udhetimi_id
          AND u.shofer_id = ${perdoruesi.id}
          AND u.vende > 0
        RETURNING u.id
      ),
      kerkesa_ndryshuar AS (
        UPDATE kerkesat k
        SET statusi = 'pranuar',
            perditesuar_me = NOW()
        FROM udhetimi_ndryshuar u
        WHERE k.id = ${kerkesaId}
          AND k.udhetimi_id = u.id
          AND k.statusi = 'ne_pritje'
        RETURNING k.id
      )
      SELECT id::text AS id
      FROM kerkesa_ndryshuar
    `;

    if (!rows.length) {
      return {
        ok: false,
        mesazhi: "Kerkesa nuk mund te pranohet. Mund te jete pranuar ose nuk ka vende.",
      };
    }

    const kerkesa = await sql`
      SELECT udhetimi_id
      FROM kerkesat
      WHERE id = ${kerkesaId}
    `;

    if (kerkesa.length) {
      revalidatePath("/");
      revalidatePath("/panel");
      revalidatePath(`/udhetimi/${kerkesa[0].udhetimi_id}`);
    }

    return { ok: true, mesazhi: "Kerkesa u pranua." };
  } catch (error) {
    console.error("Gabim ne pranimin e kerkeses:", error);
    return { ok: false, mesazhi: "Nuk u pranua kerkesa. Provo perseri." };
  }
}
