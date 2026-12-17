import { NextResponse } from "next/server";
import { supabaseServer } from "./supabase/server";
export const json = (data: unknown, status = 200) => NextResponse.json(data, { status });
export async function requireUser() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  return { sb, user };
}
export const errMsg = (e: unknown) => (e instanceof Error ? e.message : "Unexpected error");
