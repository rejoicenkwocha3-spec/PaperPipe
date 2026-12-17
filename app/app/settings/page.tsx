import { supabaseServer } from "@/lib/supabase/server";
import SettingsForm from "@/components/app/SettingsForm";
import { PageTitle } from "@/components/app/ui";
export const metadata = { title: "Settings" };
export default async function Settings() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const { data: p } = await sb.from("profiles").select("full_name,company").eq("id", user!.id).maybeSingle();
  return (<><PageTitle title="Settings" sub={`Signed in as ${user!.email}`} /><SettingsForm id={user!.id} name={p?.full_name ?? ""} company={p?.company ?? ""} />
    <form action="/auth/signout" method="post" className="mt-10"><button className="btn-black">Sign out</button></form></>);
}
