import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import Uploader from "@/components/app/Uploader";
import { Empty, PageTitle, StatusBadge, fmtDate } from "@/components/app/ui";
export const metadata = { title: "Documents" };
export default async function Documents() {
  const sb = await supabaseServer();
  const { data: docs } = await sb.from("documents").select("id,filename,status,pages,size_bytes,created_at").order("created_at", { ascending: false });
  return (<><PageTitle title="Documents" sub="Everything you have uploaded. Open a document to extract, ask or export." />
    <Uploader />
    <div className="mt-10">{!docs?.length ? <Empty>Nothing here yet.</Empty> :
      <div className="card overflow-x-auto bg-white"><table className="w-full min-w-[560px] text-left"><thead className="bg-yellow"><tr>{["File", "Pages", "Size", "Status", "Uploaded"].map((h) => <th key={h} className="p-3 text-sm">{h}</th>)}</tr></thead>
        <tbody>{docs.map((d) => <tr key={d.id} className="border-t border-black/15 hover:bg-yellow-soft"><td className="p-3 font-semibold"><Link href={`/app/documents/${d.id}`} className="hover:underline">{d.filename}</Link></td><td className="p-3">{d.pages}</td><td className="p-3">{(d.size_bytes / 1024).toFixed(0)} KB</td><td className="p-3"><StatusBadge s={d.status} /></td><td className="p-3 text-sm">{fmtDate(d.created_at)}</td></tr>)}</tbody></table></div>}</div></>);
}
