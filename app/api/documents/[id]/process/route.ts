import { json, requireUser, errMsg } from "@/lib/api";
import { getAccount } from "@/lib/usage";
import { filePart, parseToMarkdown } from "@/lib/gemini";
import { deliverWebhook } from "@/lib/webhooks";
export const maxDuration = 300;

async function notify(sb: import("@supabase/supabase-js").SupabaseClient, userId: string, event: string, data: unknown) {
  const { data: hook } = await sb.from("webhooks").select("url,secret,active").eq("user_id", userId).maybeSingle();
  if (hook?.active) { const ok = await deliverWebhook(hook, event, data); await sb.from("webhooks").update({ last_status: ok ? "ok" : "failed" }).eq("user_id", userId); }
}


export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const { sb, user } = await requireUser(); if (!user) return json({ error: "Not signed in" }, 401);
  const { data: doc } = await sb.from("documents").select("*").eq("id", id).maybeSingle();
  if (!doc) return json({ error: "Not found" }, 404);
  if (doc.status === "processing") return json({ error: "Already processing" }, 409);
  const acct = await getAccount(sb, user.id);
  if (doc.pages > acct.remaining) return json({ error: `This document needs ${doc.pages} page credits but you have ${acct.remaining} left on the ${acct.plan.name} plan. Upgrade in Billing.` }, 402);
  // Atomic claim: only one request may move the document into "processing".
  const claim = await sb.from("documents").update({ status: "processing", error: null }).eq("id", id).neq("status", "processing").select("id");
  if (!claim.data?.length) return json({ error: "Already processing" }, 409);
  try {
    const dl = await sb.storage.from("documents").download(doc.storage_path);
    if (dl.error || !dl.data) throw new Error("Could not read the stored file");
    const markdown = await parseToMarkdown(filePart(doc.mime_type, Buffer.from(await dl.data.arrayBuffer())));
    if (!markdown) throw new Error("No content could be read from this document");
    await sb.from("documents").update({ status: "done", markdown }).eq("id", id);
    await sb.from("usage_events").insert({ user_id: user.id, document_id: id, kind: "parse", pages: doc.pages });
    if (["growth", "scale"].includes(acct.plan.id)) await notify(sb, user.id, "document.processed", { document_id: id, filename: doc.filename, pages: doc.pages, markdown });
    return json({ ok: true });
  } catch (e) {
    await sb.from("documents").update({ status: "failed", error: errMsg(e) }).eq("id", id);
    return json({ error: errMsg(e) }, 500);
  }
}
