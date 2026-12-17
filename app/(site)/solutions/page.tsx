import Link from "next/link";
import { FinalCTA, PageHero } from "@/components/site/Sections";
import { SOLUTIONS } from "@/lib/content";
export const metadata = { title: "Solutions" };
export default function Solutions() {
  return (<><PageHero tag="Solutions" title="For every team that drowns in documents." sub="Pick your industry to see the documents, fields and outcomes PaperPipe handles." />
    <section className="py-20"><div className="wrap grid gap-6 md:grid-cols-2">{SOLUTIONS.map((s, i) => (
      <Link key={s.slug} href={`/solutions/${s.slug}`} className={`card block p-10 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#000] ${["bg-yellow", "bg-pink", "bg-sky", "bg-mint", "bg-yellow-soft"][i]}`}><h2 className="h3">{s.name}</h2><p className="mt-4 text-lg">{s.sub}</p></Link>))}</div></section><section className="bg-black py-20 text-white"><div className="wrap"><span className="tag-sky">Problems we solve</span><h2 className="h2 mt-8">Stop retyping. Get your data.</h2>
      <div className="mt-12 grid gap-px bg-white/20 md:grid-cols-2 lg:grid-cols-4">{[["Replace manual entry", "Review filled-in data instead of typing it."], ["Unify scattered files", "PDFs, scans and photos land in one consistent JSON shape."], ["Keep data flowing", "Process as files arrive and push results by webhook."], ["Automate decisions", "Feed typed fields straight into the next step of your process."]].map(([t, d]) => <div key={t} className="bg-black p-8"><h3 className="text-2xl font-bold text-yellow">{t}</h3><p className="mt-3 text-white/75">{d}</p></div>)}</div></div></section><FinalCTA /></>);
}
