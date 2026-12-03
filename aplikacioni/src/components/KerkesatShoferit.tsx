"use client";
import { useEffect, useState, useTransition } from "react";
import { pranoKerkesen } from "@/app/actions/kerkesat";
type Kerkese = { id: string; udhetari: string; statusi: string; nisja: string; destinacioni: string; vende: number };
export default function KerkesatShoferit() {
 const [lista, setLista] = useState<Kerkese[]>([]);
 const [online, setOnline] = useState(true);
 const [mesazhi, setMesazhi] = useState("");
 const [busy, startTransition] = useTransition();
 async function lexo() {
  if (!navigator.onLine) { setOnline(false); return; }
  try { const r = await fetch("/api/kerkesat", { cache: "no-store" }); if (!r.ok) throw Error(); setLista(await r.json()); setOnline(true); }
  catch { setOnline(false); }
 }
 useEffect(() => {
  void lexo();
  const timer = window.setInterval(() => void lexo(), 5000);
  const on = () => void lexo(), off = () => setOnline(false);
  window.addEventListener("online", on); window.addEventListener("offline", off);
  return () => { window.clearInterval(timer); window.removeEventListener("online", on); window.removeEventListener("offline", off); };
 }, []);
 function prano(id: string) { startTransition(async () => { const r = await pranoKerkesen(id); setMesazhi(r.mesazhi); if (r.ok) await lexo(); }); }
 return <section className="mt-8 rounded-2xl bg-white p-6 shadow">
  <h2 className="text-xl font-bold">Kerkesat per udhetimet e mia</h2>
  {!online && <p role="status" className="mt-3 rounded-lg bg-yellow-50 p-3 text-yellow-800">Po rilidhemi. Po shfaqet gjendja e fundit e ruajtur.</p>}
  {mesazhi && <p role="status" className="mt-3">{mesazhi}</p>}
  {lista.length === 0 ? <p className="mt-4">Nuk ka kerkesa per momentin.</p> : lista.map(k => <article key={k.id} className="mt-4 rounded-xl border p-4">
   <p className="font-semibold">{k.udhetari}</p><p>{k.nisja} - {k.destinacioni}</p><p>Statusi: {k.statusi}</p><p>Vende te lira: {k.vende}</p>
   {k.statusi === "ne_pritje" && <button disabled={busy || !online} onClick={() => prano(k.id)} className="mt-3 rounded-lg bg-green-700 px-4 py-2 text-white disabled:opacity-50">{busy ? "Duke pranuar..." : "Prano kerkesen"}</button>}
  </article>)}
 </section>;
}
