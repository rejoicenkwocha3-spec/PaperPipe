"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/browser";

type Mode = "login" | "signup" | "forgot" | "reset";
const COPY: Record<Mode, { title: string; cta: string }> = {
  login: { title: "Sign in", cta: "Sign in" }, signup: { title: "Get Started", cta: "Create account" },
  forgot: { title: "Reset your password", cta: "Send reset link" }, reset: { title: "Choose a new password", cta: "Update password" },
};
export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState(""); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const next = sp.get("next") || (sp.get("plan") ? `/app/billing?plan=${sp.get("plan")}` : "/app");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setMsg(""); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get("email") ?? ""); const password = String(f.get("password") ?? "");
    const sb = supabaseBrowser(); const origin = window.location.origin;
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        router.replace(next); router.refresh();
      } else if (mode === "signup") {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") ?? "") }, emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}` } });
        if (error) throw error;
        if (data.session) { router.replace(next); router.refresh(); } else setMsg("Check your inbox to confirm your email, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setMsg("If that email has an account, a reset link is on its way.");
      } else {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        router.replace("/app"); router.refresh();
      }
    } catch (e) { setErr(e instanceof Error ? e.message : "Something went wrong."); } finally { setBusy(false); }
  }
  return (
    <div className="card w-full max-w-md bg-white p-8 shadow-[8px_8px_0_#000]">
      <h1 className="display text-5xl">{COPY[mode].title}</h1>
      <form onSubmit={submit} className="mt-8 space-y-4">
        {mode === "signup" && <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" autoComplete="name" className="field" /></div>}
        {mode !== "reset" && <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" className="field" /></div>}
        {mode !== "forgot" && <div><label className="label" htmlFor="password">{mode === "reset" ? "New password" : "Password"}</label><input id="password" name="password" type="password" required minLength={mode === "login" ? 1 : 8} autoComplete={mode === "login" ? "current-password" : "new-password"} className="field" /></div>}
        {err && <p role="alert" className="border-2 border-black bg-pink p-3 text-sm">{err}</p>}
        {msg && <p role="status" className="border-2 border-black bg-mint p-3 text-sm">{msg}</p>}
        <button disabled={busy} className="btn-yellow w-full disabled:opacity-60">{busy ? "Please wait…" : COPY[mode].cta}</button>
      </form>
      <div className="mt-6 space-y-2 text-sm">
        {mode === "login" && <><p><Link href="/forgot-password" className="font-semibold underline">Forgot your password?</Link></p><p>New here? <Link href="/signup" className="font-semibold underline">Get Started</Link></p></>}
        {mode === "signup" && <p>Already have an account? <Link href="/login" className="font-semibold underline">Sign in</Link></p>}
        {mode === "forgot" && <p><Link href="/login" className="font-semibold underline">Back to sign in</Link></p>}
      </div>
    </div>
  );
}
