import { redirect } from "next/navigation";
import Shell from "@/components/app/Shell";
import { supabaseServer } from "@/lib/supabase/server";
import { getAccount } from "@/lib/usage";
export const metadata = { title: "Workspace", robots: { index: false } };
export const dynamic = "force-dynamic";
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser(); if (!user) redirect("/login");
  const a = await getAccount(sb, user.id);
  return <Shell email={user.email ?? ""} planName={a.plan.name} used={a.used} limit={a.plan.pages}>{children}</Shell>;
}
