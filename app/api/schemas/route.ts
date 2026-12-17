import { z } from "zod";
import { json, requireUser } from "@/lib/api";
import { fieldSchema } from "@/lib/validation";
import { getAccount } from "@/lib/usage";
const LIMITS = { free: 3, starter: 20, growth: Infinity, scale: Infinity } as const;
const body = z.object({ name: z.string().min(1).max(80), description: z.string().max(300).optional(), fields: z.array(fieldSchema).min(1).max(40) });
export async function POST(req: Request) {
  const { sb, user } = await requireUser(); if (!user) return json({ error: "Not signed in" }, 401);
  const p = body.safeParse(await req.json().catch(() => ({}))); if (!p.success) return json({ error: p.error.issues[0]?.message ?? "Invalid schema" }, 400);
  const names = p.data.fields.map((f) => f.name); if (new Set(names).size !== names.length) return json({ error: "Field names must be unique" }, 400);
  const [{ plan }, { count }] = await Promise.all([getAccount(sb, user.id), sb.from("schemas").select("id", { count: "exact", head: true })]);
  if ((count ?? 0) >= LIMITS[plan.id]) return json({ error: `The ${plan.name} plan allows ${LIMITS[plan.id]} saved schemas. Upgrade for more.` }, 402);
  const { data, error } = await sb.from("schemas").insert({ user_id: user.id, ...p.data }).select().single();
  return error ? json({ error: error.message }, 500) : json({ schema: data }, 201);
}
