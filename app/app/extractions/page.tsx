import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import { ResultCard } from "@/components/app/DocPanels";
import { Empty, PageTitle, fmtDate } from "@/components/app/ui";
export const metadata = { title: "Extractions" };
export default async function Extractions() {
  const sb = await supabaseServer();
  const { data } = await sb.from("extractions").select("id,schema_name,result,created_at,document_id,documents(filename)").order("created_at", { ascending: false }).limit(100);
  const rows = (data ?? []) as unknown as { id: string; schema_name: string; result: Record<string, unknown>; created_at: string; document_id: string; documents: { filename: string } | null }[];
  return (<><PageTitle title="Extractions" sub="Every structured result you have produced."><a href="/api/extractions/export" className="btn-yellow btn-sm">Export all as CSV</a></PageTitle>
    {!rows.length ? <Empty>No extractions yet. Open a processed document and run a schema.</Empty> :
      <div className="grid gap-6 lg:grid-cols-2">{rows.map((r) => <div key={r.id}><p className="mb-1 text-sm"><Link href={`/app/documents/${r.document_id}`} className="font-bold underline">{r.documents?.filename}</Link></p><ResultCard name={r.schema_name ?? "Extraction"} result={r.result} when={fmtDate(r.created_at)} filename={r.documents?.filename ?? "extraction"} /></div>)}</div>}</>);
}
