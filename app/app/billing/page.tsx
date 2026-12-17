import { supabaseServer } from "@/lib/supabase/server";
import { getAccount } from "@/lib/usage";
import { PLANS } from "@/lib/plans";
import { PageTitle, fmtDate } from "@/components/app/ui";
export const metadata = { title: "Billing" };
export const dynamic = "force-dynamic";
export default async function Billing({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan: want } = await searchParams;
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser(); const a = await getAccount(sb, user!.id);
  const { data: subs } = await sb.from("subscriptions").select("*").order("created_at", { ascending: false });
  // client_reference_id lets the verified Stripe webhook attribute the payment to this account.
  const link = (base?: string) => base ? `${base}${base.includes("?") ? "&" : "?"}client_reference_id=${user!.id}&prefilled_email=${encodeURIComponent(user!.email ?? "")}` : undefined;
  return (<><PageTitle title="Billing" sub="Your plan changes only after Stripe confirms the payment to our server, not when you return from checkout." />
    <div className="card mb-8 bg-yellow p-6"><p className="text-sm font-semibold uppercase">Current plan</p><p className="display text-5xl">{a.plan.name}</p><p className="mt-1">{a.used} of {a.plan.pages} pages used this month</p></div>
    {want && want !== a.plan.id && <p className="mb-6 border-2 border-black bg-sky p-3">You selected the <b className="capitalize">{want}</b> plan. Press its upgrade button below to continue to checkout.</p>}
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">{PLANS.filter((p) => p.id !== "free").map((p) => { const cur = a.plan.id === p.id; const href = link(p.link);
      return (<div key={p.id} className={`card flex flex-col p-6 ${p.highlight ? "bg-yellow-soft" : "bg-white"} ${want === p.id ? "shadow-[6px_6px_0_#000]" : ""}`}><h3 className="text-2xl font-extrabold">{p.name}</h3><p className="mt-2"><span className="display text-5xl">${p.price}</span>/mo</p><p className="mt-1 font-semibold">{p.pages.toLocaleString()} pages</p>
        <ul className="my-4 flex-1 list-disc space-y-1 pl-5 text-sm">{p.features.slice(0, 4).map((f) => <li key={f}>{f}</li>)}</ul>
        {cur ? <span className="btn-white pointer-events-none opacity-70">Current plan</span> : href ? <a href={href} className="btn-yellow">Upgrade to {p.name}</a> : <span className="text-sm">Checkout link not configured.</span>}</div>); })}</div>
    <p className="mt-4 text-sm text-[#555]">Payments are handled by Stripe. Manage or cancel a subscription from the receipt email Stripe sends you, or contact us.</p>
    <h2 className="h3 mb-4 mt-12">Payment history</h2>
    {!subs?.length ? <p className="text-[#555]">No confirmed payments yet.</p> : <div className="card overflow-x-auto bg-white"><table className="w-full text-left"><thead className="bg-yellow"><tr>{["Date", "Plan", "Amount", "Status"].map((h) => <th key={h} className="p-3 text-sm">{h}</th>)}</tr></thead><tbody>{subs.map((s) => <tr key={s.id} className="border-t border-black/15"><td className="p-3 text-sm">{fmtDate(s.created_at)}</td><td className="p-3 capitalize">{s.plan}</td><td className="p-3">${((s.amount_cents ?? 0) / 100).toFixed(2)}</td><td className="p-3 capitalize">{s.status}</td></tr>)}</tbody></table></div>}</>);
}
