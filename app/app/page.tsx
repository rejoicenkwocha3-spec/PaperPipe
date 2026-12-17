import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import { getAccount } from "@/lib/usage";
import { Empty, PageTitle, Stat, StatusBadge, fmtDate } from "@/components/app/ui";
export default async function Overview() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const a = await getAccount(sb, user!.id);
  const [{ data: docs }, docCount, exCount] = await Promise.all([
    sb.from("documents").select("id,filename,status,pages,created_at").order("created_at", { ascending: false }).limit(6),
    sb.from("documents").select("id", { count: "exact", head: true }), sb.from("extractions").select("id", { count: "exact", head: true })]);
  const name = a.profile?.full_name || user!.email?.split("@")[0];
  return (<>
    <PageTitle title={`Welcome, ${name}`} sub="Upload a document, parse it, then extract fields or ask questions."><Link href="/app/documents" className="btn-yellow">Upload a document</Link></PageTitle>
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"><Stat label="Plan" value={a.plan.name} color="bg-yellow" /><Stat label="Pages left" value={a.remaining} color="bg-pink" /><Stat label="Documents" value={docCount.count ?? 0} color="bg-sky" /><Stat label="Extractions" value={exCount.count ?? 0} color="bg-mint" /></div>
    <h2 className="h3 mb-4 mt-12">Recent documents</h2>
    {!docs?.length ? <Empty>No documents yet. <Link href="/app/documents" className="font-bold underline">Upload your first one.</Link></Empty> :
      <div className="card divide-y divide-black/15 bg-white">{docs.map((d) => <Link key={d.id} href={`/app/documents/${d.id}`} className="flex items-center justify-between gap-4 p-4 hover:bg-yellow-soft"><span className="min-w-0 truncate font-semibold">{d.filename}</span><span className="flex shrink-0 items-center gap-4 text-sm text-[#555]"><span className="hidden sm:inline">{fmtDate(d.created_at)}</span><span>{d.pages}p</span><StatusBadge s={d.status} /></span></Link>)}</div>}
  </>);
}
