import Link from "next/link";
import { FinalCTA, PageHero } from "@/components/site/Sections";
export const metadata = { title: "Careers" };
export default function Careers() {
  return (<><PageHero tag="Careers" title="Help us end manual data entry." sub="We are a small team building the pipe between documents and the systems that need their data." />
    <section className="py-20"><div className="wrap grid gap-6 md:grid-cols-3">{[["Small and focused", "Few meetings, clear ownership, and shipping every week."], ["Customer-close", "Everyone reads real documents from real customers."], ["Remote-friendly", "Work from where you work best."]].map(([t, d], i) => <div key={t} className={`card p-8 ${["bg-yellow", "bg-pink", "bg-sky"][i]}`}><h2 className="text-2xl font-extrabold">{t}</h2><p className="mt-3">{d}</p></div>)}</div>
      <div className="wrap mt-10"><p className="max-w-2xl text-lg">There are no open roles listed right now. If you would like to be considered for future openings, <Link href="/contact" className="font-bold underline">send us a note</Link> and choose &quot;Other&quot;.</p></div></section><FinalCTA /></>);
}
