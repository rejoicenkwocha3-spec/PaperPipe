import Link from "next/link";
import { FinalCTA, PageHero } from "@/components/site/Sections";
import { ARTICLES } from "@/lib/content";
export const metadata = { title: "Resources" };
export default function Resources() {
  return (<><PageHero tag="Resources" title="Guides for turning paper into pipelines." sub="Practical playbooks on parsing, schemas and handling real-world documents." />
    <section className="py-20"><div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">{ARTICLES.map((a, i) => (
      <Link key={a.slug} href={`/resources/${a.slug}`} className={`card flex flex-col p-8 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#000] ${["bg-pink", "bg-yellow", "bg-sky", "bg-mint", "bg-yellow-soft"][i]}`}><span className="tag w-fit bg-white text-base">{a.tag}</span><h2 className="mt-6 text-2xl font-extrabold tracking-tight">{a.title}</h2><p className="mt-3 flex-1">{a.summary}</p><p className="mt-6 text-sm font-semibold">{a.read} read →</p></Link>))}</div></section><FinalCTA /></>);
}
