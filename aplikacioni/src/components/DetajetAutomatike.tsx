"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Props = {
  udhetimiId: number;
  vende: number;
};

type Udhetim = {
  id: string | number;
  vende: number;
};

type StatusKerkese = {
  id: string;
  statusi: "ne_pritje" | "pranuar" | "refuzuar";
} | null;

export default function DetajetAutomatike({ udhetimiId, vende }: Props) {
  const [vendetLira, setVendetLira] = useState(vende);
  const [statusi, setStatusi] = useState("Duke kontrolluar...");
  const [online, setOnline] = useState(true);

  useEffect(() => {
    let active = true;
    async function lexo() {
      if (!navigator.onLine) {
        setOnline(false);
        return;
      }
      try {
        const [ud, st] = await Promise.all([
          fetch("/api/udhetimet", { cache: "no-store" }),
          fetch(`/api/kerkesat/status?udhetimiId=${udhetimiId}`, { cache: "no-store" }),
        ]);
        if (!ud.ok) throw new Error();
        const udhetimet: Udhetim[] = await ud.json();
        const kerkese: StatusKerkese = st.ok ? await st.json() : null;
        if (!active) return;
        const u = udhetimet.find(x => Number(x.id) === udhetimiId);
        if (u) setVendetLira(Number(u.vende));
        if (!st.ok) setStatusi("Nuk mund te lexohet statusi");
        else if (!kerkese) setStatusi("Ende nuk eshte derguar kerkese");
        else setStatusi(kerkese.statusi === "pranuar" ? "Pranuar" : kerkese.statusi === "ne_pritje" ? "Ne pritje" : "Refuzuar");
        setOnline(true);
      } catch { if (active) setOnline(false); }
    }
    void lexo();
    const t = window.setInterval(() => void lexo(), 5000);
    const on = () => void lexo();
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { active = false; window.clearInterval(t); window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, [udhetimiId]);

  return <div className="mt-6 space-y-3">
    <p>Vende te lira: <strong>{vendetLira}</strong></p>
    <p>Statusi i kerkeses: <strong>{statusi}</strong></p>
    {vendetLira > 0 ? (
      <Link href={`/udhetimi/${udhetimiId}/kerkesa`} className="inline-flex w-full justify-center rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">Kerko vend</Link>
    ) : (
      <button disabled className="w-full cursor-not-allowed rounded-xl bg-gray-300 px-5 py-3 font-semibold text-gray-600">Nuk ka vende te lira</button>
    )}
    { !online && <p role="status">Po rilidhemi. Po shfaqet gjendja e fundit e ruajtur.</p> }
  </div>;
}
