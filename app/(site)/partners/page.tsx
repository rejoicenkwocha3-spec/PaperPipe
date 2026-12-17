import Link from "next/link";
import { FinalCTA, PageHero } from "@/components/site/Sections";
export const metadata = { title: "Partners" };
export default function Partners() {
  return (<><PageHero tag="Partners" title="Build document automation with PaperPipe." sub="Agencies, consultants and software teams can use PaperPipe as the document layer in the solutions they deliver." />
    <section className="py-20"><div className="wrap grid gap-6 md:grid-cols-2">{[["Agencies and consultants", "Deliver intake, invoice and contract automation for your clients on a predictable page-based plan."], ["Software teams", "Use PaperPipe exports (JSON, CSV, Markdown) as the ingestion step for your own product."]].map(([t, d], i) => <div key={t} className={`card p-10 ${["bg-yellow", "bg-pink"][i]}`}><h2 className="h3">{t}</h2><p className="mt-4 text-lg">{d}</p></div>)}</div>
      <div className="wrap mt-10"><Link href="/contact" className="btn-yellow">Talk to us about partnering</Link></div></section><FinalCTA /></>);
}
