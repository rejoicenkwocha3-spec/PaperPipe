import { FinalCTA, PageHero, SectionHead } from "@/components/site/Sections";
import { Icon } from "@/components/site/Illustrations";
export const metadata = { title: "About" };
const VALUES = [["shield", "Accuracy over confidence", "We return null before we return a guess."], ["key", "Your data stays yours", "Private storage, per-account access, no training on your files by us."], ["bolt", "Fast to value", "Upload a file and see structured data in minutes, not a quarter."], ["users", "Plain language", "Docs and product copy written for the people who do the work."]];
export default function About() {
  return (<><PageHero tag="About PaperPipe" title="We exist because retyping PDFs is a waste of people." sub="PaperPipe turns the documents businesses already have into data they can use, without a data-entry team in the middle." />
    <section className="py-20 sm:py-28"><div className="wrap grid gap-12 lg:grid-cols-2"><div><SectionHead tag="Our story" title="Paper is not going away." /></div><div className="space-y-5 text-xl text-[#222]"><p>Invoices, intake forms, contracts and delivery notes still arrive as PDFs, scans and photos. Somebody ends up reading them and typing the same values into a system, over and over.</p><p>We built PaperPipe to be the pipe between those documents and your tools: read the page the way a person would, return exactly the fields you asked for, and be honest when something is not there.</p></div></div></section>
    <section className="bg-canvas py-20 sm:py-28"><div className="wrap"><SectionHead tag="Principles" title="How we build." />
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">{VALUES.map(([i, t, d], k) => <div key={t} className={`card p-8 ${["bg-yellow", "bg-pink", "bg-sky", "bg-mint"][k]}`}><Icon name={i} className="h-10 w-10" /><h3 className="mt-5 text-2xl font-extrabold">{t}</h3><p className="mt-2">{d}</p></div>)}</div></div></section>
    <FinalCTA /></>);
}
