import { supabaseServer } from "@/lib/supabase/server";
import SchemaBuilder from "@/components/app/SchemaBuilder";
import DeleteButton from "@/components/app/DeleteButton";
import { Empty, PageTitle } from "@/components/app/ui";
export const metadata = { title: "Schemas" };
export default async function Schemas() {
  const sb = await supabaseServer(); const { data } = await sb.from("schemas").select("*").order("created_at", { ascending: false });
  return (<><PageTitle title="Schemas" sub="Describe the fields you want back. Use database-style names and short descriptions." />
    <SchemaBuilder /><h2 className="h3 mb-4 mt-12">Saved schemas</h2>
    {!data?.length ? <Empty>No schemas yet.</Empty> : <div className="grid gap-5 md:grid-cols-2">{data.map((s) => (
      <div key={s.id} className="card bg-white p-5"><div className="flex items-start justify-between gap-3"><h3 className="text-xl font-extrabold">{s.name}</h3><DeleteButton table="schemas" id={s.id} /></div>
        <ul className="mt-3 space-y-1 font-mono text-sm">{(s.fields as { name: string; type: string }[]).map((f) => <li key={f.name}>{f.name} <span className="text-[#777]">: {f.type}</span></li>)}</ul></div>))}</div>}</>);
}
