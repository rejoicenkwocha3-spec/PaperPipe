import Link from "next/link";
import { FAQList, FinalCTA, PageHero, SectionHead } from "@/components/site/Sections";
import { Icon } from "@/components/site/Illustrations";
import { PRODUCTS, FAQ } from "@/lib/content";
export const metadata = { title: "Product" };
export default function Product() {
  return (<>
    <PageHero tag="The platform" title="Parse. Extract. Ask. Export." sub="One workspace that takes a document from raw file to structured, usable data." />
    <section className="py-20 sm:py-28"><div className="wrap space-y-8">
      {PRODUCTS.map((p, i) => (
        <div key={p.slug} className={`grid gap-10 border-2 border-black p-8 sm:p-14 lg:grid-cols-2 ${p.color}`}>
          <div className={i % 2 ? "lg:order-2" : ""}><span className="tag bg-white">{p.name}</span><h2 className="h3 mt-6 !text-5xl">{p.headline}</h2><p className="mt-5 text-lg">{p.sub}</p><Link href={`/product/${p.slug}`} className="btn-white mt-8">Explore {p.name} <Icon name="arrow" className="h-5 w-5" /></Link></div>
          <ul className="grid gap-3 sm:grid-cols-2">{p.features.slice(0, 4).map((f) => <li key={f.title} className="card bg-white p-5"><Icon name={f.icon} /><p className="mt-3 font-bold">{f.title}</p><p className="mt-1 text-sm text-[#444]">{f.body}</p></li>)}</ul>
        </div>))}
    </div></section>
    <section className="py-20"><div className="wrap"><SectionHead tag="Built in" title="Security, limits and control baked in." /><div className="mt-12 grid gap-6 md:grid-cols-3">{[["Private by default", "Row-level security and a private bucket isolate every account.", "bg-mint"], ["Usage you can see", "Monthly page credits, per-day charts and an activity log.", "bg-yellow"], ["Interfaces for everyone", "A no-code workspace today, plus JSON, CSV and Markdown exports.", "bg-pink"]].map(([t, d, c]) => <div key={t} className={`card p-8 ${c}`}><h3 className="text-2xl font-extrabold">{t}</h3><p className="mt-3 text-lg">{d}</p></div>)}</div></div></section>
    <section className="bg-canvas py-20"><div className="wrap"><SectionHead tag="Integrations" title="Fits the tools you already use." sub="Export JSON, CSV or Markdown to any spreadsheet, database, knowledge base or automation tool. Webhook delivery is available on Growth and Scale." /></div></section>
    <section className="py-20"><div className="wrap"><FAQList items={FAQ} /></div></section>
    <FinalCTA /></>);
}
