"use client";
import { useState } from "react";
export default function WebhookForm({ initialUrl, allowed, lastStatus }: { initialUrl: string; allowed: boolean; lastStatus: string | null }) {
  const [url, setUrl] = useState(initialUrl); const [msg, setMsg] = useState(""); const [err, setErr] = useState(""); const [secret, setSecret] = useState("");
  async function save(test: boolean) {
    setMsg(""); setErr("");
    const r = await fetch("/api/webhook-settings", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ url, test }) }); const j = await r.json();
    if (!r.ok) return setErr(j.error); setSecret(j.secret); setMsg(test ? (j.delivered ? "Saved. Test delivered." : "Saved, but the test delivery failed.") : "Saved.");
  }
  async function remove() { await fetch("/api/webhook-settings", { method: "DELETE" }); setUrl(""); setSecret(""); setMsg("Webhook removed."); }
  return (<div className="card space-y-4 bg-white p-6 lg:col-span-2"><h2 className="h3">Webhook delivery</h2>
    <p className="text-[#444]">We POST a signed JSON event when a document is processed or an extraction completes. Header <code>x-paperpipe-signature: sha256=HMAC(secret, timestamp + "." + body)</code>. {!allowed && <b>Available on Growth and Scale plans.</b>}</p>
    <div className="flex flex-wrap gap-3"><input aria-label="Webhook URL" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/hooks/paperpipe" disabled={!allowed} className="field max-w-xl" />
      <button disabled={!allowed || !url} onClick={() => save(false)} className="btn-yellow btn-sm disabled:opacity-50">Save</button><button disabled={!allowed || !url} onClick={() => save(true)} className="btn-white btn-sm disabled:opacity-50">Save and send test</button>{initialUrl && <button onClick={remove} className="btn-pink btn-sm">Remove</button>}</div>
    {lastStatus && <p className="text-sm">Last delivery: <b>{lastStatus}</b></p>}
    {secret && <p className="break-all text-sm">Signing secret: <code className="bg-yellow px-1">{secret}</code></p>}
    {msg && <p className="border-2 border-black bg-mint p-3">{msg}</p>}{err && <p role="alert" className="border-2 border-black bg-pink p-3">{err}</p>}</div>);
}
