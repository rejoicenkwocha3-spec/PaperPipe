import { json, requireUser, errMsg } from "@/lib/api";
import { getAccount } from "@/lib/usage";
import { filePart, parseToMarkdown } from "@/lib/gemini";
export const maxDuration = 300;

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
    return json({ ok: true });
  } catch (e) {
    await sb.from("documents").update({ status: "failed", error: errMsg(e) }).eq("id", id);
    return json({ error: errMsg(e) }, 500);
  }
}
