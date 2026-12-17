import { supabaseServer } from "@/lib/supabase/server";
import SettingsForm from "@/components/app/SettingsForm";
import WebhookForm from "@/components/app/WebhookForm";
import { getAccount } from "@/lib/usage";
import { PageTitle } from "@/components/app/ui";
export const metadata = { title: "Settings" };
export default async function Settings() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const { data: p } = await sb.from("profiles").select("full_name,company").eq("id", user!.id).maybeSingle();
  const a = await getAccount(sb, user!.id); const { data: hook } = await sb.from("webhooks").select("url,last_status").eq("user_id", user!.id).maybeSingle();
  return (<><PageTitle title="Settings" sub={`Signed in as ${user!.email}`} /><SettingsForm id={user!.id} name={p?.full_name ?? ""} company={p?.company ?? ""} />
    <div className="mt-8 grid"><WebhookForm initialUrl={hook?.url ?? ""} allowed={["growth", "scale"].includes(a.plan.id)} lastStatus={hook?.last_status ?? null} /></div>
    <form action="/auth/signout" method="post" className="mt-10"><button className="btn-black">Sign out</button></form></>);
}
