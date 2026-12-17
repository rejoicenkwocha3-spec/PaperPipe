import Link from "next/link";
import { PLANS } from "@/lib/plans";
import { FAQ } from "@/lib/content";
import { Icon, PipeMachine } from "./Illustrations";

export function CTAButtons({ className = "" }: { className?: string }) {
  return (<div className={`flex flex-wrap gap-4 ${className}`}>
    <Link href="/signup" className="btn-yellow">Get Started <Icon name="arrow" className="h-5 w-5" /></Link>
    <Link href="/login" className="btn-pink">Sign in</Link>
  </div>);
}

export function PageHero({ tag, title, sub, tagClass = "tag-sky" }: { tag: string; title: string; sub?: string; tagClass?: string }) {
  return (
    <section className="bg-hero-grad">
      <div className="wrap py-20 sm:py-28">
        <span className={tagClass}>{tag}</span>
        <h1 className="display mt-8 max-w-5xl text-[52px] sm:text-7xl lg:text-8xl">{title}</h1>
        {sub && <p className="lead mt-8 max-w-3xl">{sub}</p>}
        <CTAButtons className="mt-10" />
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="bg-[#06143a] py-16 sm:py-24" style={{ backgroundImage: "radial-gradient(#fff 1px,transparent 1px),radial-gradient(#9ee0f8 1px,transparent 1px)", backgroundSize: "90px 90px,140px 140px", backgroundPosition: "0 0,40px 60px" }}>
      <div className="wrap">
        <div className="grid items-center gap-10 bg-hero-grad p-8 sm:p-16 lg:grid-cols-2">
          <div>
            <span className="tag-sky">Get Started</span>
            <h2 className="h2 mt-8">Get unstuck.<br />Get PaperPipe.</h2>
            <p className="lead mt-6 max-w-xl">Turn complex documents into reliable data for your applications, spreadsheets and workflows. Start with your own files and see what you can build.</p>
            <CTAButtons className="mt-8" />
          </div>
          <PipeMachine className="mx-auto w-full max-w-[520px]" />
        </div>
      </div>
    </section>
  );
}

export function PricingCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${compact ? "lg:grid-cols-4" : "xl:grid-cols-4"}`}>
      {PLANS.map((p) => (
        <div key={p.id} className={`card flex flex-col p-7 ${p.highlight ? "bg-yellow shadow-[6px_6px_0_#000]" : ""}`}>
          {p.highlight && <span className="mb-3 w-fit border-2 border-black bg-white px-2 py-0.5 text-xs font-bold uppercase">Most popular</span>}
          <h3 className="text-2xl font-extrabold">{p.name}</h3>
          <p className="mt-1 min-h-[3rem] text-[#444]">{p.blurb}</p>
          <p className="mt-4"><span className="display text-6xl">${p.price}</span><span className="ml-1 text-[#555]">/month</span></p>
          <p className="mt-1 font-semibold">{p.pages.toLocaleString()} pages / month</p>
          <ul className="my-6 flex-1 space-y-2.5">{p.features.map((f) => <li key={f} className="flex gap-2"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0" />{f}</li>)}</ul>
          <Link href={p.id === "free" ? "/signup" : `/signup?plan=${p.id}`} className={p.highlight ? "btn-black" : "btn-yellow"}>{p.id === "free" ? "Get Started" : `Choose ${p.name}`}</Link>
        </div>))}
    </div>
  );
}

export function FAQList({ items = FAQ }: { items?: [string, string][] }) {
  return (
    <div className="divide-y-2 divide-black border-y-2 border-black">
      {items.map(([q, a]) => (
        <details key={q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-bold sm:text-2xl">{q}<span className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-black bg-yellow text-2xl leading-none group-open:rotate-45">+</span></summary>
          <p className="mt-3 max-w-3xl text-lg text-[#333]">{a}</p>
        </details>))}
    </div>
  );
}

export function SectionHead({ tag, title, sub, tagClass = "tag-grad", center = false }: { tag: string; title: string; sub?: string; tagClass?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}>
      <span className={tagClass}>{tag}</span>
      <h2 className="h2 mt-8">{title}</h2>
      {sub && <p className="lead mt-6">{sub}</p>}
    </div>
  );
}
