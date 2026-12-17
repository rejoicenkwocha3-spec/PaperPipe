"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
type F = { name: string; description: string; type: string };
export const TEMPLATES: Record<string, { name: string; fields: F[] }> = {
  Invoice: { name: "Invoice", fields: [{ name: "vendor_name", description: "Company issuing the invoice", type: "string" }, { name: "invoice_number", description: "", type: "string" }, { name: "invoice_date", description: "", type: "date" }, { name: "total_due", description: "Total including tax", type: "number" }, { name: "currency", description: "ISO currency code", type: "string" }, { name: "line_items", description: "Each line as 'description - amount'", type: "list" }] },
  Receipt: { name: "Receipt", fields: [{ name: "merchant", description: "", type: "string" }, { name: "purchase_date", description: "", type: "date" }, { name: "total", description: "", type: "number" }, { name: "payment_method", description: "", type: "string" }] },
  Form: { name: "Intake form", fields: [{ name: "full_name", description: "", type: "string" }, { name: "date_of_birth", description: "", type: "date" }, { name: "email", description: "", type: "string" }, { name: "consent_given", description: "True if the consent box is ticked", type: "boolean" }] },
  Contract: { name: "Contract", fields: [{ name: "parties", description: "Names of all parties", type: "list" }, { name: "effective_date", description: "", type: "date" }, { name: "term_months", description: "Contract length in months", type: "number" }, { name: "governing_law", description: "", type: "string" }] },
};
export default function SchemaBuilder() {
  const router = useRouter(); const [name, setName] = useState(""); const [fields, setFields] = useState<F[]>([{ name: "", description: "", type: "string" }]);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = (i: number, k: keyof F, v: string) => setFields((f) => f.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const r = await fetch("/api/schemas", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name, fields: fields.map((f) => ({ ...f, description: f.description || undefined })) }) });
    const j = await r.json().catch(() => ({})); setBusy(false);
    if (!r.ok) setErr(j.error || "Failed"); else { setName(""); setFields([{ name: "", description: "", type: "string" }]); router.refresh(); }
  }
  return (<form onSubmit={save} className="card space-y-4 bg-white p-6">
    <div className="flex flex-wrap items-center gap-2"><span className="text-sm font-semibold">Start from:</span>{Object.entries(TEMPLATES).map(([k, t]) => <button type="button" key={k} onClick={() => { setName(t.name); setFields(t.fields); }} className="btn-white btn-sm !px-3 !py-1.5">{k}</button>)}</div>
    <div><label className="label" htmlFor="sname">Schema name</label><input id="sname" value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} className="field" /></div>
    <div className="space-y-3">{fields.map((f, i) => (<div key={i} className="grid gap-2 sm:grid-cols-[1.2fr_1.6fr_1fr_auto]">
      <input aria-label="Field name" placeholder="field_name" value={f.name} onChange={(e) => set(i, "name", e.target.value)} required className="field font-mono" />
      <input aria-label="Description" placeholder="Description (optional)" value={f.description} onChange={(e) => set(i, "description", e.target.value)} className="field" />
      <select aria-label="Type" value={f.type} onChange={(e) => set(i, "type", e.target.value)} className="field">{["string", "number", "boolean", "date", "list"].map((t) => <option key={t}>{t}</option>)}</select>
      <button type="button" aria-label="Remove field" disabled={fields.length === 1} onClick={() => setFields((x) => x.filter((_, j) => j !== i))} className="btn-white btn-sm disabled:opacity-40">✕</button></div>))}</div>
    <div className="flex flex-wrap gap-3"><button type="button" onClick={() => setFields((f) => [...f, { name: "", description: "", type: "string" }])} className="btn-white btn-sm">+ Add field</button><button disabled={busy} className="btn-yellow btn-sm disabled:opacity-60">{busy ? "Saving…" : "Save schema"}</button></div>
    {err && <p role="alert" className="border-2 border-black bg-pink p-3 text-sm">{err}</p>}</form>);
}
