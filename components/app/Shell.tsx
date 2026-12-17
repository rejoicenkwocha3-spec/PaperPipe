"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/site/Illustrations";
const LINKS = [["/app", "Overview", "home"], ["/app/documents", "Documents", "doc"], ["/app/schemas", "Schemas", "extract"], ["/app/extractions", "Extractions", "table"], ["/app/usage", "Usage", "chart"], ["/app/billing", "Billing", "card"], ["/app/settings", "Settings", "cog"]];
export default function Shell({ children, email, planName, used, limit }: { children: React.ReactNode; email: string; planName: string; used: number; limit: number }) {
  const path = usePathname(); const pct = Math.min(100, Math.round((used / Math.max(1, limit)) * 100));
  const active = (h: string) => (h === "/app" ? path === "/app" : path.startsWith(h));
  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-[270px_1fr]">
      <aside className="bg-black text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <Link href="/app" className="flex items-center gap-2 p-3"><span className="flex h-11 w-14 items-center justify-center overflow-hidden rounded-sm bg-white"><Image src="/logo.jpg" alt="PaperPipe" width={490} height={356} className="h-11 w-auto object-cover" /></span><span className="text-xl font-extrabold">PaperPipe</span></Link>
        <nav className="flex gap-1 overflow-x-auto px-2 pb-3 lg:flex-1 lg:flex-col lg:overflow-visible lg:pb-0" aria-label="Application">
          {LINKS.map(([h, l, i]) => <Link key={h} href={h} className={`flex shrink-0 items-center gap-3 px-4 py-3 text-base font-medium ${active(h) ? "bg-yellow text-black" : "hover:bg-white/10"}`}><Icon name={i} className="h-5 w-5" />{l}</Link>)}
        </nav>
        <div className="hidden space-y-4 border-t border-white/15 p-4 lg:block">
          <div><div className="mb-1 flex justify-between text-sm"><span>{planName} plan</span><span>{used}/{limit} pages</span></div><div className="h-3 border border-white bg-black"><div className={`h-full ${pct > 90 ? "bg-pink" : "bg-yellow"}`} style={{ width: `${pct}%` }} /></div></div>
          <p className="truncate text-sm text-white/70">{email}</p>
          <form action="/auth/signout" method="post"><button className="btn-white btn-sm w-full !text-black">Sign out</button></form>
        </div>
      </aside>
      <div className="min-w-0 p-5 sm:p-8 lg:p-10">{children}</div>
    </div>
  );
}
