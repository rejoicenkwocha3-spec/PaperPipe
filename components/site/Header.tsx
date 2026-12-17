"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { NAV, TOP_LINKS } from "@/lib/nav";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" aria-label="PaperPipe home" className={`flex h-full items-center gap-2 ${dark ? "" : ""}`}>
      <span className="flex h-12 w-14 items-center justify-center overflow-hidden rounded-sm bg-white"><Image src="/logo.jpg" alt="PaperPipe" width={490} height={356} className="h-12 w-auto object-cover" priority /></span>
      <span className="hidden text-xl font-extrabold tracking-tight text-white sm:block">PaperPipe</span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-black">
      <div className="flex items-stretch gap-1.5 p-1.5">
        <div className="flex items-center px-3"><Logo /></div>
        <nav className="hidden flex-1 items-center rounded-md bg-nav px-3 lg:flex" aria-label="Main">
          {NAV.map((g) => (
            <div key={g.label} className="group relative">
              <button className="flex items-center gap-1.5 px-4 py-5 text-base font-medium text-white group-hover:text-yellow">{g.label}<span className="text-[10px]">▾</span></button>
              <div className="invisible absolute left-0 top-full z-50 w-[340px] border-2 border-black bg-white p-2 opacity-0 shadow-[6px_6px_0_#000] transition group-hover:visible group-hover:opacity-100">
                {g.items.map((i) => (
                  <Link key={i.href} href={i.href} className="block px-3 py-2.5 hover:bg-yellow">
                    <span className="block font-bold">{i.title}</span><span className="block text-sm text-[#555]">{i.desc}</span>
                  </Link>))}
              </div>
            </div>))}
          {TOP_LINKS.map((l) => <Link key={l.href} href={l.href} className="px-4 py-5 text-base font-medium text-white hover:text-yellow">{l.label}</Link>)}
          <div className="ml-auto flex items-center gap-3">
            <Link href="/login" className="btn-white btn-sm">Sign in</Link>
            <Link href="/signup" className="btn-yellow btn-sm">Get Started</Link>
          </div>
        </nav>
        <div className="flex flex-1 lg:hidden rounded-md bg-nav" />
        <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="flex w-16 items-center justify-center rounded-md bg-nav text-white lg:hidden">
          <svg width="30" height="30" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">{open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 6h18M3 12h18M3 18h18" />}</svg>
        </button>
      </div>
      {open && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto bg-nav px-5 pb-8 text-white lg:hidden">
          {NAV.map((g) => (
            <div key={g.label} className="border-b border-white/15 py-4">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-yellow">{g.label}</p>
              {g.items.map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="block py-2 text-lg">{i.title}</Link>)}
            </div>))}
          <Link href="/pricing" onClick={() => setOpen(false)} className="block border-b border-white/15 py-4 text-lg font-semibold">Pricing</Link>
          <div className="mt-6 flex gap-3">
            <Link href="/login" onClick={() => setOpen(false)} className="btn-white flex-1 !text-black">Sign in</Link>
            <Link href="/signup" onClick={() => setOpen(false)} className="btn-yellow flex-1 !text-black">Get Started</Link>
          </div>
        </div>)}
    </header>
  );
}
