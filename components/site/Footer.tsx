import Link from "next/link";
import { Logo } from "./Header";
const COLS = [
  { t: "Product", l: [["Overview", "/product"], ["Parse", "/product/parse"], ["Extract", "/product/extract"], ["Ask", "/product/ask"], ["Export", "/product/export"], ["Pricing", "/pricing"]] },
  { t: "Solutions", l: [["Finance", "/solutions/finance"], ["Healthcare", "/solutions/healthcare"], ["Legal", "/solutions/legal"], ["Logistics", "/solutions/logistics"], ["Insurance", "/solutions/insurance"]] },
  { t: "Resources", l: [["Documentation", "/docs"], ["Guides", "/resources"], ["Security", "/security"]] },
  { t: "Company", l: [["About", "/about"], ["Partners", "/partners"], ["Careers", "/careers"], ["Contact", "/contact"], ["Terms", "/terms"], ["Privacy", "/privacy"]] },
  { t: "Get started", l: [["Create account", "/signup"], ["Sign in", "/login"], ["Reset password", "/forgot-password"]] },
];
export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.3fr_3fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-white/70">Documents in. Structured data out. Built for teams who are tired of retyping PDFs.</p>
          <div className="mt-6 flex gap-3"><Link href="/signup" className="btn-yellow btn-sm !text-black">Get Started</Link><Link href="/login" className="btn-white btn-sm !text-black">Sign in</Link></div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {COLS.map((c) => (
            <div key={c.t}><p className="mb-4 text-sm font-semibold uppercase tracking-widest text-yellow">{c.t}</p>
              <ul className="space-y-2.5">{c.l.map(([n, h]) => <li key={h}><Link href={h} className="text-white/80 hover:text-white hover:underline">{n}</Link></li>)}</ul></div>))}
        </div>
      </div>
      <div className="border-t border-white/15"><div className="wrap flex flex-col justify-between gap-2 py-6 text-sm text-white/60 sm:flex-row"><span>© {new Date().getFullYear()} PaperPipe. All rights reserved.</span><span>Structured data from the documents you already have.</span></div></div>
    </footer>
  );
}
