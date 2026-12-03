"use client";

import { useState, useTransition } from "react";
import { dergoKerkesen } from "@/app/actions/kerkesat";

export default function DergoKerkesen({ udhetimiId }: { udhetimiId: number }) {
  const [mesazhi, setMesazhi] = useState("");
  const [derguar, setDerguar] = useState(false);
  const [nePritje, startTransition] = useTransition();

  function dergo() {
    startTransition(async () => {
      const rezultati = await dergoKerkesen(udhetimiId);
      setMesazhi(rezultati.mesazhi);
      setDerguar(rezultati.ok);
    });
  }

  return (
    <div className="mt-4 space-y-3">
      <button
        type="button"
        onClick={dergo}
        disabled={nePritje || derguar}
        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-50"
      >
        {nePritje ? "Duke derguar..." : derguar ? "Kerkesa u dergua" : "Dergo kerkesen"}
      </button>
      {mesazhi && <p role="status">{mesazhi}</p>}
    </div>
  );
}