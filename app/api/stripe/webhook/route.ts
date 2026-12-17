import crypto from "crypto";
import { supabaseAdmin } from "@/lib/supabase/server";
import { planByAmount } from "@/lib/plans";
export const runtime = "nodejs";

/** Verifies Stripe's signature (HMAC-SHA256, 5 min tolerance) without trusting the redirect. */
function verify(payload: string, header: string, secret: string) {
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = parts.t; const sig = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || !sig.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${payload}`).digest("hex");
  return sig.some((s) => s.length === expected.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET; if (!secret) return new Response("Webhook not configured", { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get("stripe-signature") ?? "", secret)) return new Response("Bad signature", { status: 400 });
  const event = JSON.parse(raw); const obj = event.data?.object ?? {};
  const db = supabaseAdmin();
  if (event.type === "checkout.session.completed" && obj.payment_status === "paid") {
    const userId: string | undefined = obj.client_reference_id; const plan = planByAmount(obj.amount_total ?? -1);
    if (!userId || !plan) return new Response("Ignored: no user reference or unknown amount", { status: 200 });
    await db.from("subscriptions").upsert({ user_id: userId, plan: plan.id, amount_cents: obj.amount_total, stripe_session_id: obj.id, stripe_customer_id: obj.customer ?? null, status: "active" }, { onConflict: "stripe_session_id" });
    await db.from("profiles").update({ plan: plan.id, stripe_customer_id: obj.customer ?? null }).eq("id", userId);
  } else if (event.type === "customer.subscription.deleted" && obj.customer) {
    await db.from("profiles").update({ plan: "free" }).eq("stripe_customer_id", obj.customer);
    await db.from("subscriptions").update({ status: "canceled" }).eq("stripe_customer_id", obj.customer);
  }
  return new Response("ok");
}
