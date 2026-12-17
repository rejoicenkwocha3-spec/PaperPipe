import { supabaseServer } from "@/lib/supabase/server";
import { getAccount, monthStart } from "@/lib/usage";
import { Empty, PageTitle, Stat, fmtDate } from "@/components/app/ui";
export const metadata = { title: "Usage" };
export default async function Usage() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser(); const a = await getAccount(sb, user!.id);
  const { data: ev } = await sb.from("usage_events").select("id,kind,pages,created_at,documents(filename)").gte("created_at", monthStart()).order("created_at", { ascending: false });
  const rows = (ev ?? []) as unknown as { id: string; kind: string; pages: number; created_at: string; documents: { filename: string } | null }[];
  const byDay: Record<string, number> = {}; rows.forEach((r) => { const d = r.created_at.slice(8, 10); byDay[d] = (byDay[d] ?? 0) + r.pages; });
  const days = Object.entries(byDay).sort(); const max = Math.max(1, ...days.map(([, v]) => v)); const pct = Math.min(100, Math.round((a.used / a.plan.pages) * 100));
  return (<><PageTitle title="Usage" sub="Page credits used this calendar month. Allowances reset on the 1st (UTC)." />
    <div className="grid gap-5 sm:grid-cols-3"><Stat label="Used" value={a.used} color="bg-pink" /><Stat label="Remaining" value={a.remaining} color="bg-mint" /><Stat label="Monthly allowance" value={a.plan.pages} color="bg-yellow" /></div>
    <div className="card mt-6 bg-white p-6"><div className="mb-2 flex justify-between text-sm font-semibold"><span>{a.plan.name} plan</span><span>{pct}%</span></div><div className="h-5 border-2 border-black"><div className={pct > 90 ? "h-full bg-pink" : "h-full bg-yellow"} style={{ width: `${pct}%` }} /></div></div>
    <h2 className="h3 mb-4 mt-10">Pages by day</h2>
    {!days.length ? <Empty>No usage yet this month.</Empty> : <div className="card flex h-56 items-end gap-2 bg-white p-5" role="img" aria-label="Pages used per day">{days.map(([d, v]) => <div key={d} className="flex flex-1 flex-col items-center justify-end gap-1"><span className="text-xs font-bold">{v}</span><div className="w-full max-w-10 border-2 border-black bg-sky" style={{ height: `${(v / max) * 140}px` }} /><span className="text-xs">{d}</span></div>)}</div>}
    <h2 className="h3 mb-4 mt-10">Activity</h2>
    {!rows.length ? null : <div className="card overflow-x-auto bg-white"><table className="w-full min-w-[480px] text-left"><thead className="bg-yellow"><tr>{["When", "Action", "Document", "Pages"].map((h) => <th key={h} className="p-3 text-sm">{h}</th>)}</tr></thead><tbody>{rows.map((r) => <tr key={r.id} className="border-t border-black/15"><td className="p-3 text-sm">{fmtDate(r.created_at)}</td><td className="p-3 capitalize">{r.kind}</td><td className="p-3">{r.documents?.filename ?? "(deleted)"}</td><td className="p-3">{r.pages}</td></tr>)}</tbody></table></div>}</>);
}
