"use client";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Icon } from "@/components/site/Illustrations";
import { MAX_FILE_BYTES } from "@/lib/plans";
export default function Uploader() {
  const router = useRouter(); const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false); const [drag, setDrag] = useState(false); const [log, setLog] = useState<string[]>([]); const [err, setErr] = useState("");
  async function handle(files: FileList | File[]) {
    setErr(""); setBusy(true); const notes: string[] = [];
    for (const f of Array.from(files)) {
      if (f.size > MAX_FILE_BYTES) { setErr(`${f.name} is larger than 10 MB`); continue; }
      setLog([...notes, `Uploading ${f.name}…`]);
      const fd = new FormData(); fd.append("file", f);
      const r = await fetch("/api/documents", { method: "POST", body: fd }); const j = await r.json();
      if (!r.ok) { setErr(`${f.name}: ${j.error}`); continue; }
      notes.push(`Uploaded ${f.name}`); setLog([...notes, `Processing ${f.name}…`]);
      const p = await fetch(`/api/documents/${j.document.id}/process`, { method: "POST" }); const pj = await p.json();
      if (!p.ok) setErr(`${f.name}: ${pj.error}`); else notes.push(`Processed ${f.name}`);
      setLog([...notes]); router.refresh();
    }
    setBusy(false); if (input.current) input.current.value = "";
  }
  return (<div>
    <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); if (!busy) handle(e.dataTransfer.files); }}
      className={`card flex flex-col items-center gap-3 border-dashed p-10 text-center ${drag ? "bg-yellow" : "bg-white"}`}>
      <Icon name="upload" className="h-10 w-10" /><p className="text-xl font-bold">Drop files here, or</p>
      <button disabled={busy} onClick={() => input.current?.click()} className="btn-yellow disabled:opacity-60">{busy ? "Working…" : "Choose files"}</button>
      <input ref={input} type="file" multiple hidden accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.csv,.md,.html,.htm" onChange={(e) => e.target.files && handle(e.target.files)} />
      <p className="text-sm text-[#555]">PDF, PNG, JPG, WEBP, TXT, CSV, MD, HTML · up to 10 MB · each file is parsed on upload and uses page credits</p>
    </div>
    {log.length > 0 && <ul className="mt-3 text-sm" aria-live="polite">{log.map((l) => <li key={l}>{l}</li>)}</ul>}
    {err && <p role="alert" className="mt-3 border-2 border-black bg-pink p-3 text-sm">{err}</p>}
  </div>);
}
