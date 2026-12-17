import { FAQList, FinalCTA, PageHero, PricingCards, SectionHead } from "@/components/site/Sections";
import { FAQ } from "@/lib/content";
import { PLANS } from "@/lib/plans";
export const metadata = { title: "Pricing" };
const ROWS: [string, (p: (typeof PLANS)[number]) => string][] = [
  ["Pages per month", (p) => p.pages.toLocaleString()], ["Monthly price", (p) => (p.price ? `$${p.price}` : "$0")],
  ["Saved schemas", (p) => ({ free: "3", starter: "20", growth: "Unlimited", scale: "Unlimited" }[p.id]!)],
  ["Ask your documents", () => "Included"], ["Webhook delivery", (p) => (["growth", "scale"].includes(p.id) ? "Included" : "—")], ["JSON, CSV, Markdown export", () => "Included"],
  ["Priority support", (p) => (p.id === "scale" ? "Included" : p.id === "free" ? "—" : "Email")],
];
export default function Pricing() {
  return (<><PageHero tag="Pricing" title="Pay for pages. Not for promises." sub="Start free with 25 pages. Upgrade when your volume grows. Payments are processed securely by Stripe." />
    <section className="py-20 sm:py-28"><div className="wrap"><PricingCards />
      <p className="mt-6 text-sm text-[#555]">One page credit = one PDF page, one image, or about 3,000 characters of text. Allowances reset each calendar month.</p></div></section>
    <section className="bg-canvas py-20"><div className="wrap"><SectionHead tag="Compare" title="Every plan, side by side." />
      <div className="mt-10 overflow-x-auto"><table className="w-full min-w-[640px] border-2 border-black bg-white text-left">
        <thead><tr className="bg-yellow">{["", ...PLANS.map((p) => p.name)].map((h) => <th key={h} className="border-b-2 border-black p-4 text-lg">{h}</th>)}</tr></thead>
        <tbody>{ROWS.map(([l, f]) => <tr key={l} className="border-b border-black/20"><td className="p-4 font-semibold">{l}</td>{PLANS.map((p) => <td key={p.id} className="p-4">{f(p)}</td>)}</tr>)}</tbody></table></div></div></section>
    <section className="py-20"><div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]"><div><span className="tag-grad">FAQ</span><h2 className="h2 mt-8">Billing questions.</h2></div><FAQList items={[...FAQ.slice(1, 2), ...FAQ.slice(4, 5), ["How do I upgrade?", "Sign in, open Billing, and choose a plan. You are taken to a secure Stripe checkout. Your plan activates once Stripe confirms the payment."]]} /></div></section>
    <FinalCTA /></>);
}
