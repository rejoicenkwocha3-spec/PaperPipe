import { notFound } from "next/navigation";
import { FinalCTA, PageHero, SectionHead } from "@/components/site/Sections";
import { Icon } from "@/components/site/Illustrations";
import { SOLUTIONS } from "@/lib/content";
export const generateStaticParams = () => SOLUTIONS.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const s = SOLUTIONS.find((x) => x.slug === slug); return { title: s?.name }; }
export default async function SolutionDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = SOLUTIONS.find((x) => x.slug === slug); if (!s) notFound();
  return (<><PageHero tag={s.name} title={s.headline} sub={s.sub} />
    <section className="py-20 sm:py-28"><div className="wrap"><SectionHead tag="Outcomes" title="What changes for your team." />
      <div className="mt-12 grid gap-6 md:grid-cols-3">{s.outcomes.map((o, i) => <div key={o.title} className={`card p-8 ${["bg-yellow", "bg-pink", "bg-sky"][i]}`}><Icon name={o.icon} className="h-10 w-10" /><h3 className="mt-6 text-2xl font-extrabold">{o.title}</h3><p className="mt-3 text-lg">{o.body}</p></div>)}</div></div></section>
    <section className="bg-black py-20 text-white"><div className="wrap grid gap-12 lg:grid-cols-2">
      <div><span className="tag-sky">Documents</span><h2 className="h3 mt-6 !text-5xl">Documents we handle here.</h2><ul className="mt-8 space-y-3 text-xl">{s.docs.map((d) => <li key={d} className="flex gap-3"><Icon name="check" className="text-yellow" />{d}</li>)}</ul></div>
      <div><span className="tag">Starter schema</span><h2 className="h3 mt-6 !text-5xl">Typical fields.</h2><div className="mt-8 flex flex-wrap gap-3 font-mono">{s.fields.map((f) => <span key={f} className="border-2 border-white px-3 py-2 text-lg">{f}</span>)}</div></div></div></section>
    <FinalCTA /></>);
}
