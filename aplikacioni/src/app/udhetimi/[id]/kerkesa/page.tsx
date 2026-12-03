import Link from "next/link";
import { notFound } from "next/navigation";
import { gjejUdhetimin } from "@/lib/udhetimet";
import DergoKerkesen from "@/components/DergoKerkesen";
export const dynamic = "force-dynamic";
export default async function Kerkesa({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let udhetim;
  try { udhetim = await gjejUdhetimin(id); }
  catch { return <main className="min-h-screen bg-gray-100 p-8"><p role="alert">Nuk u lidh me databazen. Provo perseri.</p><Link href="/">Kthehu te lista</Link></main>; }
  if (!udhetim) notFound();
  return <main className="min-h-screen bg-gray-100 px-4 py-10"><div className="mx-auto max-w-2xl"><Link href={`/udhetimi/${id}`} className="mb-6 inline-block text-blue-700">Kthehu te detajet</Link><section className="rounded-2xl bg-white p-6 shadow-md"><p className="text-sm font-semibold text-blue-700">AAB - RideShare</p><h1 className="mt-3 text-3xl font-bold text-gray-900">Kerko vend</h1><div className="mt-6 space-y-4"><div className="rounded-xl bg-gray-50 p-4"><p className="text-sm text-gray-500">Udhetimi</p><p className="mt-1 font-semibold">{udhetim.nisja} - {udhetim.destinacioni}</p></div><div className="rounded-xl bg-gray-50 p-4"><p className="text-sm text-gray-500">Ora e nisjes</p><p className="mt-1 font-semibold">{udhetim.ora}</p></div><div className="rounded-xl bg-gray-50 p-4"><p className="text-sm text-gray-500">Vendtakimi</p><p className="mt-1 font-semibold">{udhetim.vendtakimi}</p></div><div className="rounded-xl bg-gray-50 p-4"><p className="text-sm text-gray-500">Vende te lira</p><p className="mt-1 font-semibold">{udhetim.vende}</p></div></div>{udhetim.vende > 0 ? <DergoKerkesen udhetimiId={Number(id)} /> : <p className="mt-5 rounded-xl bg-red-50 p-4 text-red-700">Nuk ka vende te lira per momentin.</p>}<Link href={`/udhetimi/${id}`} className="mt-6 inline-flex w-full justify-center rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white">Kthehu te detajet</Link></section></div></main>;
}