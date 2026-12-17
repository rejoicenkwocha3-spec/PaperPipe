export const PageTitle = ({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h1 className="display text-5xl sm:text-6xl">{title}</h1>{sub && <p className="mt-3 max-w-2xl text-lg text-[#444]">{sub}</p>}</div>{children}</div>);
export const Stat = ({ label, value, color = "bg-white" }: { label: string; value: string | number; color?: string }) => (
  <div className={`card p-6 ${color}`}><p className="text-sm font-semibold uppercase tracking-wider">{label}</p><p className="display mt-2 text-5xl">{value}</p></div>);
export const Empty = ({ children }: { children: React.ReactNode }) => (<div className="card bg-white p-10 text-center text-[#444]">{children}</div>);
export const StatusBadge = ({ s }: { s: string }) => (
  <span className={`border border-black px-2 py-0.5 text-xs font-bold uppercase ${s === "done" ? "bg-mint" : s === "failed" ? "bg-pink" : s === "processing" ? "bg-amber" : "bg-white"}`}>{s}</span>);
export const fmtDate = (d: string) => new Date(d).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
