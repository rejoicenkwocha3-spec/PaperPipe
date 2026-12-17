import Link from "next/link";
import Ticker from "@/components/site/Ticker";
import { CTAButtons, FAQList, FinalCTA, PricingCards, SectionHead } from "@/components/site/Sections";
import { Hero3D, Icon } from "@/components/site/Illustrations";
import { ARTICLES, FORMATS, PRODUCTS, SOLUTIONS } from "@/lib/content";

const WHY = [
  { icon: "layers", t: "Reads layout, not just text", d: "Columns, sidebars, headers and footers are understood before a single character is copied." },
  { icon: "table", t: "Tables that stay tables", d: "Merged cells and multi-line rows become Markdown tables and typed lists." },
  { icon: "check", t: "Marks and checkboxes", d: "Ticked boxes become true values, so form answers never disappear." },
  { icon: "shield", t: "Null, never a guess", d: "If a field is not in the document, you get null. Gaps stay visible." },
  { icon: "key", t: "Private by design", d: "Per-account storage and row-level security keep your files yours." },
  { icon: "plug", t: "Output you can use", d: "JSON, CSV and Markdown, shaped by the schema you define." },
];
const STEPS = [
  ["Upload", "Drop in PDFs, scans, photos or text files."], ["Parse", "PaperPipe reads layout, text, tables and marks."],
  ["Extract or ask", "Define a schema or ask a question in plain language."], ["Export", "Download JSON, CSV or Markdown."],
];

export default function Home() {
  return (
    <>
      <Ticker />
      <section className="bg-hero-grad">
        <div className="wrap flex min-h-[640px] flex-col items-center justify-center py-20 text-center">
          <span className="tag-sky !inline-flex items-center gap-2"><Icon name="bolt" className="h-5 w-5" />Support for 8 file types</span>
          <h1 className="display mt-14 text-[56px] sm:text-8xl lg:text-[118px]" style={{ lineHeight: 0.98 }}>We structure<br />your unstructured data</h1>
          <p className="lead mt-10 max-w-2xl">Parse PDFs, tables, forms and scans into structured data your workflows and agents can trust.</p>
          <CTAButtons className="mt-12 justify-center" />
        </div>
      </section>

      <section className="border-y-2 border-black bg-black py-5 text-white" aria-label="Supported formats">
        <div className="overflow-hidden"><div className="marquee flex w-max gap-12 text-2xl font-extrabold tracking-wide">{[...Array(6)].flatMap(() => FORMATS).map((f, i) => <span key={i} className="flex items-center gap-12">{f}<span className="text-yellow">✦</span></span>)}</div></div>
      </section>

      <section className="bg-hero-grad pb-20 pt-20 sm:pt-28">
        <div className="wrap">
          <div className="bg-canvas p-6 sm:p-14 lg:p-20">
            <span className="tag">Extract Your Data</span>
            <div className="mt-8 grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-end">
              <h2 className="h2">Turn documents into products that power your business.</h2>
              <p className="lead">Build a knowledge base that answers your team&apos;s questions, or extract the exact fields you need to automate workflows in the systems you already use.</p>
            </div>
            <div className="mt-14 grid gap-0 md:grid-cols-2">
              <div className="bg-pink p-8 sm:p-12">
                <Icon name="chat" className="h-12 w-12" /><h3 className="h3 mt-6">Build a knowledge base</h3>
                <p className="mt-4 text-lg">Upload policies, contracts and reports once. Ask questions in plain language and get answers drawn only from your own pages.</p>
                <Hero3D className="mt-8 w-full" /><Link href="/product/ask" className="btn-white mt-8">Explore Ask <Icon name="arrow" className="h-5 w-5" /></Link>
              </div>
              <div className="bg-yellow p-8 sm:p-12">
                <Icon name="extract" className="h-12 w-12" /><h3 className="h3 mt-6">Extract exact fields</h3>
                <p className="mt-4 text-lg">Define the fields your system needs. Get typed JSON back for every invoice, form or contract you upload.</p>
                <Hero3D className="mt-8 w-full" /><Link href="/product/extract" className="btn-white mt-8">Explore Extract <Icon name="arrow" className="h-5 w-5" /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="wrap">
          <h2 className="h2">By the numbers</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[["8", "File types supported", "bg-yellow"], ["3", "Export formats: JSON, CSV, Markdown", "bg-amber"], ["10 MB", "Per file, scans and photos included", "bg-pink"]].map(([n, l, c]) => (
              <div key={l} className="bg-black px-8 py-14 text-center text-white"><p className="display text-7xl sm:text-8xl">{n}</p><div className={`mx-auto my-8 h-1.5 w-4/5 ${c}`} /><p className="text-xl">{l}</p></div>))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="wrap">
          <SectionHead tag="Why PaperPipe" title="Same page. Better data." sub="Most parsers copy characters. PaperPipe understands the document, so the data you get back is the data on the page." center />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w, i) => (
              <div key={w.t} className={`card p-8 ${["bg-yellow", "bg-pink", "bg-sky", "bg-mint", "bg-yellow-soft", "bg-pink-soft"][i]}`}>
                <Icon name={w.icon} className="h-10 w-10" /><h3 className="mt-6 text-2xl font-extrabold tracking-tight">{w.t}</h3><p className="mt-3 text-lg">{w.d}</p>
              </div>))}
          </div>
        </div>
      </section>

      <section className="bg-black py-20 text-white sm:py-28">
        <div className="wrap">
          <SectionHead tag="How it works" title="From paper to pipeline in four steps." tagClass="tag-sky" />
          <ol className="mt-14 grid gap-px bg-white/20 md:grid-cols-4">
            {STEPS.map(([t, d], i) => (<li key={t} className="bg-black p-8"><span className="display text-7xl text-yellow">0{i + 1}</span><h3 className="mt-6 text-2xl font-bold">{t}</h3><p className="mt-3 text-white/75">{d}</p></li>))}
          </ol>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead tag="The platform" title="Four tools. One workspace." sub="Each step works on its own and feeds the next." />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {PRODUCTS.map((p) => (
              <Link key={p.slug} href={`/product/${p.slug}`} className={`group card block p-10 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#000] ${p.color}`}>
                <span className="tag bg-white">{p.name}</span><h3 className="h3 mt-6">{p.headline}</h3><p className="mt-4 text-lg">{p.sub}</p>
                <span className="mt-8 inline-flex items-center gap-2 font-bold">Learn more <Icon name="arrow" className="h-5 w-5 transition group-hover:translate-x-1" /></span>
              </Link>))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 sm:py-28">
        <div className="wrap">
          <SectionHead tag="Solutions" title="Built for the documents your team actually gets." />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((s) => (
              <Link key={s.slug} href={`/solutions/${s.slug}`} className="card group block bg-white p-8 transition hover:bg-yellow">
                <h3 className="text-2xl font-extrabold tracking-tight">{s.name}</h3><p className="mt-3 text-[#333]">{s.sub}</p>
                <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-[#555]">{s.docs.join(" · ")}</p>
              </Link>))}
            <div className="card flex flex-col justify-between bg-pink p-8"><h3 className="text-2xl font-extrabold">Something else?</h3><p className="mt-3">If it is a document with data in it, you can define a schema for it.</p><Link href="/contact" className="btn-white mt-6 w-fit">Talk to us</Link></div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead tag="Pricing" title="Simple plans. Start free." sub="Every plan includes the full workspace. You choose how many pages you process each month." center />
          <div className="mt-14"><PricingCards /></div>
          <p className="mt-8 text-center"><Link href="/pricing" className="font-bold underline">See full plan comparison</Link></p>
        </div>
      </section>

      <section className="bg-hero-grad py-20 sm:py-28">
        <div className="wrap">
          <SectionHead tag="Resources" title="Guides for better document automation." tagClass="tag-sky" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {ARTICLES.slice(0, 3).map((a) => (
              <Link key={a.slug} href={`/resources/${a.slug}`} className="card group flex flex-col bg-white p-8 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#000]">
                <span className="tag w-fit text-base">{a.tag}</span><h3 className="mt-6 text-2xl font-extrabold tracking-tight">{a.title}</h3><p className="mt-3 flex-1 text-[#333]">{a.summary}</p><p className="mt-6 text-sm font-semibold">{a.read} read →</p>
              </Link>))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div><span className="tag-grad">FAQ</span><h2 className="h2 mt-8">Questions, answered.</h2><p className="lead mt-6">Still unsure? <Link href="/contact" className="font-bold underline">Ask us directly.</Link></p></div>
          <FAQList />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
