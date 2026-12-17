import { z } from "zod";
import { json, requireUser } from "@/lib/api";
import { getAccount } from "@/lib/usage";
import { assertSafeWebhookUrl, deliverWebhook } from "@/lib/webhooks";
const body = z.object({ url: z.string().max(500), test: z.boolean().optional() });

export async function POST(req: Request) {
  const { sb, user } = await requireUser(); if (!user) return json({ error: "Not signed in" }, 401);
  const { plan } = await getAccount(sb, user.id);
  if (!["growth", "scale"].includes(plan.id)) return json({ error: "Webhook delivery is available on Growth and Scale plans." }, 402);
  const p = body.safeParse(await req.json().catch(() => ({}))); if (!p.success) return json({ error: "Invalid request" }, 400);
  try { await assertSafeWebhookUrl(p.data.url); } catch (e) { return json({ error: (e as Error).message }, 400); }
  const { data: existing } = await sb.from("webhooks").select("secret").eq("user_id", user.id).maybeSingle();
  const { data, error } = existing
    ? await sb.from("webhooks").update({ url: p.data.url }).eq("user_id", user.id).select().single()
    : await sb.from("webhooks").insert({ user_id: user.id, url: p.data.url }).select().single();
  if (error) return json({ error: error.message }, 500);
  let delivered: boolean | undefined;
  if (p.data.test) { delivered = await deliverWebhook(data, "webhook.test", { message: "Hello from PaperPipe" }); await sb.from("webhooks").update({ last_status: delivered ? "ok" : "failed" }).eq("user_id", user.id); }
  return json({ secret: data.secret, delivered });
}
export async function DELETE() {
  const { sb, user } = await requireUser(); if (!user) return json({ error: "Not signed in" }, 401);
  await sb.from("webhooks").delete().eq("user_id", user.id); return json({ ok: true });
}
