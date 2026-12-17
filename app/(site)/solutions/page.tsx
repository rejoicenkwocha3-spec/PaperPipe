import Link from "next/link";
import { FinalCTA, PageHero } from "@/components/site/Sections";
import { SOLUTIONS } from "@/lib/content";
export const metadata = { title: "Solutions" };
export default function Solutions() {
  return (<><PageHero tag="Solutions" title="For every team that drowns in documents." sub="Pick your industry to see the documents, fields and outcomes PaperPipe handles." />
    <section className="py-20"><div className="wrap grid gap-6 md:grid-cols-2">{SOLUTIONS.map((s, i) => (
      <Link key={s.slug} href={`/solutions/${s.slug}`} className={`card block p-10 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#000] ${["bg-yellow", "bg-pink", "bg-sky", "bg-mint", "bg-yellow-soft"][i]}`}><h2 className="h3">{s.name}</h2><p className="mt-4 text-lg">{s.sub}</p></Link>))}</div></section><FinalCTA /></>);
}
