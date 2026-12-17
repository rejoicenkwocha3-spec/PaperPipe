import { notFound } from "next/navigation";
import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import { AskPanel, DocActions, ExtractPanel, ResultCard } from "@/components/app/DocPanels";
import { PageTitle, StatusBadge, fmtDate } from "@/components/app/ui";
export const dynamic = "force-dynamic";
export default async function DocumentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const sb = await supabaseServer();
  const { data: doc } = await sb.from("documents").select("*").eq("id", id).maybeSingle(); if (!doc) notFound();
  const [{ data: schemas }, { data: ex }, { data: msgs }] = await Promise.all([
    sb.from("schemas").select("id,name").order("created_at", { ascending: false }),
    sb.from("extractions").select("*").eq("document_id", id).order("created_at", { ascending: false }),
    sb.from("messages").select("role,content").eq("document_id", id).order("created_at", { ascending: true })]);
  const ready = !!doc.markdown;
  return (<>
    <p className="mb-3"><Link href="/app/documents" className="font-semibold underline">← Documents</Link></p>
    <PageTitle title={doc.filename} sub={`${doc.pages} page${doc.pages === 1 ? "" : "s"} · ${doc.mime_type} · uploaded ${fmtDate(doc.created_at)}`}><StatusBadge s={doc.status} /></PageTitle>
    {doc.error && <p className="mb-6 border-2 border-black bg-pink p-3">{doc.error}</p>}
    <DocActions id={id} status={doc.status} filename={doc.filename} markdown={doc.markdown} />
    <div className="mt-8 grid gap-8 xl:grid-cols-2">
      <section><h2 className="h3 mb-3">Parsed Markdown</h2><div className="card max-h-[600px] overflow-auto whitespace-pre-wrap bg-white p-5 font-mono text-sm">{doc.markdown ?? "Not processed yet. Press Process."}</div></section>
      <div className="space-y-8">
        <section><h2 className="h3 mb-3">Extract fields</h2><ExtractPanel id={id} schemas={schemas ?? []} disabled={!ready} />
          <div className="mt-4 space-y-4">{(ex ?? []).map((e) => <ResultCard key={e.id} name={e.schema_name ?? "Extraction"} result={e.result} when={fmtDate(e.created_at)} filename={doc.filename} />)}</div></section>
        <section><h2 className="h3 mb-3">Ask this document</h2><AskPanel id={id} initial={msgs ?? []} disabled={!ready} /></section>
      </div></div></>);
}
