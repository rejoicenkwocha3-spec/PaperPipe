import { notFound } from "next/navigation";
import Link from "next/link";
import { FAQList, FinalCTA, PageHero, SectionHead } from "@/components/site/Sections";
import { Icon } from "@/components/site/Illustrations";
import { PRODUCTS } from "@/lib/content";
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const p = PRODUCTS.find((x) => x.slug === slug); return { title: p?.name }; }
export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = PRODUCTS.find((x) => x.slug === slug); if (!p) notFound();
  return (<>
    <PageHero tag={p.tag} title={p.headline} sub={p.sub} />
    <section className="py-20 sm:py-28"><div className="wrap"><SectionHead tag="Capabilities" title={`What ${p.name} does.`} />
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{p.features.map((f) => <div key={f.title} className={`card p-8 ${p.color}`}><Icon name={f.icon} className="h-10 w-10" /><h3 className="mt-6 text-2xl font-extrabold tracking-tight">{f.title}</h3><p className="mt-3 text-lg">{f.body}</p></div>)}</div></div></section>
    <section className="bg-black py-20 text-white sm:py-28"><div className="wrap"><SectionHead tag="How it works" title="Four quick steps." tagClass="tag-sky" />
      <ol className="mt-12 grid gap-px bg-white/20 md:grid-cols-4">{p.steps.map((s, i) => <li key={s} className="bg-black p-8"><span className="display text-6xl text-yellow">0{i + 1}</span><p className="mt-5 text-xl font-semibold">{s}</p></li>)}</ol></div></section>
    <section className="py-20 sm:py-28"><div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]"><div><span className="tag-grad">FAQ</span><h2 className="h2 mt-8">{p.name} questions.</h2></div><FAQList items={p.faq} /></div></section>
    <section className="bg-canvas py-16"><div className="wrap"><p className="mb-6 font-bold">More from PaperPipe</p><div className="flex flex-wrap gap-3">{PRODUCTS.filter((x) => x.slug !== p.slug).map((x) => <Link key={x.slug} href={`/product/${x.slug}`} className="btn-white">{x.name}</Link>)}</div></div></section>
    <FinalCTA /></>);
}
