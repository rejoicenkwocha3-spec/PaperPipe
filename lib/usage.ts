import type { SupabaseClient } from "@supabase/supabase-js";
import { planById } from "./plans";

export const monthStart = () => { const d = new Date(); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString(); };

export async function getAccount(sb: SupabaseClient, userId: string) {
  const [{ data: profile }, { data: events }] = await Promise.all([
    sb.from("profiles").select("*").eq("id", userId).maybeSingle(),
    sb.from("usage_events").select("pages").eq("user_id", userId).gte("created_at", monthStart()),
  ]);
  const plan = planById(profile?.plan);
  const used = (events ?? []).reduce((n: number, e: { pages: number }) => n + e.pages, 0);
  return { profile, plan, used, remaining: Math.max(0, plan.pages - used) };
}
