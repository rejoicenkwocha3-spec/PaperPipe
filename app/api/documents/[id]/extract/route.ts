import { z } from "zod";
import { json, requireUser, errMsg } from "@/lib/api";
import { getAccount } from "@/lib/usage";
import { fieldSchema } from "@/lib/validation";
import { extractFields, filePart } from "@/lib/gemini";
import { deliverWebhook } from "@/lib/webhooks";
export const maxDuration = 300;

async function notify(sb: import("@supabase/supabase-js").SupabaseClient, userId: string, event: string, data: unknown) {
  const { data: hook } = await sb.from("webhooks").select("url,secret,active").eq("user_id", userId).maybeSingle();
  if (hook?.active) { const ok = await deliverWebhook(hook, event, data); await sb.from("webhooks").update({ last_status: ok ? "ok" : "failed" }).eq("user_id", userId); }
}


const body = z.object({ schema_id: z.string().uuid() });

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const { sb, user } = await requireUser(); if (!user) return json({ error: "Not signed in" }, 401);
  const parsed = body.safeParse(await req.json().catch(() => ({}))); if (!parsed.success) return json({ error: "Choose a schema" }, 400);
  const [{ data: doc }, { data: schema }] = await Promise.all([sb.from("documents").select("*").eq("id", id).maybeSingle(), sb.from("schemas").select("*").eq("id", parsed.data.schema_id).maybeSingle()]);
  if (!doc || !schema) return json({ error: "Not found" }, 404);
  const fields = z.array(fieldSchema).min(1).safeParse(schema.fields); if (!fields.success) return json({ error: "This schema has invalid fields" }, 400);
  const acct = await getAccount(sb, user.id);
  if (doc.pages > acct.remaining) return json({ error: `This needs ${doc.pages} page credits but you have ${acct.remaining} left. Upgrade in Billing.` }, 402);
  try {
    const dl = await sb.storage.from("documents").download(doc.storage_path);
    if (dl.error || !dl.data) throw new Error("Could not read the stored file");
    const result = await extractFields(filePart(doc.mime_type, Buffer.from(await dl.data.arrayBuffer())), fields.data);
    const { data, error } = await sb.from("extractions").insert({ user_id: user.id, document_id: id, schema_id: schema.id, schema_name: schema.name, result }).select().single();
    if (error) throw error;
    await sb.from("usage_events").insert({ user_id: user.id, document_id: id, kind: "extract", pages: doc.pages });
    if (["growth", "scale"].includes(acct.plan.id)) await notify(sb, user.id, "extraction.completed", { extraction_id: data.id, document_id: id, filename: doc.filename, schema: schema.name, result });
    return json({ extraction: data }, 201);
  } catch (e) { return json({ error: errMsg(e) }, 500); }
}
