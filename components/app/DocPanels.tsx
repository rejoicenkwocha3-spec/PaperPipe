"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

const dl = (name: string, text: string, type: string) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); URL.revokeObjectURL(a.href); };

export function DocActions({ id, status, filename, markdown }: { id: string; status: string; filename: string; markdown: string | null }) {
  const router = useRouter(); const [busy, setBusy] = useState(""); const [err, setErr] = useState("");
  async function call(kind: "process" | "delete") {
    if (kind === "delete" && !confirm("Delete this document and its stored file?")) return;
    setBusy(kind); setErr("");
    const r = await fetch(kind === "delete" ? `/api/documents/${id}` : `/api/documents/${id}/process`, { method: kind === "delete" ? "DELETE" : "POST" });
    const j = await r.json().catch(() => ({})); setBusy("");
    if (!r.ok) { setErr(j.error || "Failed"); router.refresh(); return; }
    if (kind === "delete") router.replace("/app/documents"); else router.refresh();
  }
  return (<div><div className="flex flex-wrap gap-3">
    <button onClick={() => call("process")} disabled={!!busy || status === "processing"} className="btn-yellow btn-sm disabled:opacity-60">{busy === "process" ? "Processing…" : status === "done" ? "Re-process" : "Process"}</button>
    {markdown && <button onClick={() => dl(`${filename}.md`, markdown, "text/markdown")} className="btn-white btn-sm">Download Markdown</button>}
    {markdown && <button onClick={() => navigator.clipboard.writeText(markdown)} className="btn-white btn-sm">Copy</button>}
    <button onClick={() => call("delete")} disabled={!!busy} className="btn-pink btn-sm">Delete</button></div>
    {err && <p role="alert" className="mt-3 border-2 border-black bg-pink p-3 text-sm">{err} {err.includes("Upgrade") && <Link href="/app/billing" className="font-bold underline">Go to Billing</Link>}</p>}</div>);
}

export function ExtractPanel({ id, schemas, disabled }: { id: string; schemas: { id: string; name: string }[]; disabled: boolean }) {
  const router = useRouter(); const [sel, setSel] = useState(schemas[0]?.id ?? ""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function run() {
    setBusy(true); setErr("");
    const r = await fetch(`/api/documents/${id}/extract`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ schema_id: sel }) });
    const j = await r.json().catch(() => ({})); setBusy(false);
    if (!r.ok) setErr(j.error || "Failed"); else router.refresh();
  }
  if (!schemas.length) return <p>You have no schemas yet. <Link href="/app/schemas" className="font-bold underline">Create one</Link> to extract fields.</p>;
  return (<div><div className="flex flex-wrap gap-3"><select value={sel} onChange={(e) => setSel(e.target.value)} className="field max-w-xs" aria-label="Schema">{schemas.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
    <button onClick={run} disabled={busy || disabled} className="btn-yellow btn-sm disabled:opacity-60">{busy ? "Extracting…" : "Run extraction"}</button></div>
    {disabled && <p className="mt-2 text-sm text-[#555]">Process the document first.</p>}
    {err && <p role="alert" className="mt-3 border-2 border-black bg-pink p-3 text-sm">{err}</p>}</div>);
}

export function ResultCard({ name, result, when, filename }: { name: string; result: Record<string, unknown>; when: string; filename: string }) {
  return (<div className="card bg-white"><div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black bg-sky p-3"><b>{name}</b><span className="text-xs">{when}</span></div>
    <pre className="max-h-72 overflow-auto p-4 text-sm">{JSON.stringify(result, null, 2)}</pre>
    <div className="flex gap-2 border-t border-black/20 p-3"><button className="btn-white btn-sm" onClick={() => dl(`${filename}-${name}.json`, JSON.stringify(result, null, 2), "application/json")}>Download JSON</button><button className="btn-white btn-sm" onClick={() => navigator.clipboard.writeText(JSON.stringify(result, null, 2))}>Copy</button></div></div>);
}

export function AskPanel({ id, initial, disabled }: { id: string; initial: { role: string; content: string }[]; disabled: boolean }) {
  const [msgs, setMsgs] = useState(initial); const [q, setQ] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function send(e: React.FormEvent) {
    e.preventDefault(); const question = q.trim(); if (!question) return; setBusy(true); setErr(""); setQ("");
    setMsgs((m) => [...m, { role: "user", content: question }]);
    const r = await fetch(`/api/documents/${id}/ask`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ question }) });
    const j = await r.json().catch(() => ({})); setBusy(false);
    if (!r.ok) { setErr(j.error || "Failed"); setMsgs((m) => m.slice(0, -1)); } else setMsgs((m) => [...m, { role: "assistant", content: j.answer }]);
  }
  return (<div className="card bg-white"><div className="max-h-96 min-h-40 space-y-3 overflow-y-auto p-4" aria-live="polite">
    {!msgs.length && <p className="text-[#555]">{disabled ? "Process the document to start asking questions." : "Ask anything about this document."}</p>}
    {msgs.map((m, i) => <div key={i} className={`max-w-[85%] whitespace-pre-wrap border-2 border-black p-3 ${m.role === "user" ? "ml-auto bg-black text-white" : "bg-yellow-soft"}`}>{m.content}</div>)}
    {busy && <p className="text-sm text-[#555]">Thinking…</p>}</div>
    {err && <p role="alert" className="mx-4 mb-2 border-2 border-black bg-pink p-2 text-sm">{err}</p>}
    <form onSubmit={send} className="flex gap-2 border-t-2 border-black p-3"><input value={q} onChange={(e) => setQ(e.target.value)} disabled={disabled || busy} maxLength={2000} placeholder="Ask about this document…" className="field" aria-label="Question" /><button disabled={disabled || busy} className="btn-yellow btn-sm disabled:opacity-60">Ask</button></form></div>);
}
