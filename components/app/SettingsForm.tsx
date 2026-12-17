"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/browser";
export default function SettingsForm({ id, name, company }: { id: string; name: string; company: string }) {
  const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  async function profile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg(""); setErr(""); const f = new FormData(e.currentTarget);
    const { error } = await supabaseBrowser().from("profiles").update({ full_name: f.get("name"), company: f.get("company") }).eq("id", id);
    error ? setErr(error.message) : setMsg("Profile saved.");
  }
  async function password(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg(""); setErr(""); const f = new FormData(e.currentTarget); const pw = String(f.get("password"));
    if (pw.length < 8) return setErr("Password must be at least 8 characters.");
    const { error } = await supabaseBrowser().auth.updateUser({ password: pw }); if (error) setErr(error.message); else { setMsg("Password updated."); e.currentTarget.reset(); }
  }
  return (<div className="grid gap-8 lg:grid-cols-2">
    <form onSubmit={profile} className="card space-y-4 bg-white p-6"><h2 className="h3">Profile</h2><div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" defaultValue={name} className="field" /></div><div><label className="label" htmlFor="company">Company</label><input id="company" name="company" defaultValue={company} className="field" /></div><button className="btn-yellow btn-sm">Save profile</button></form>
    <form onSubmit={password} className="card space-y-4 bg-white p-6"><h2 className="h3">Password</h2><div><label className="label" htmlFor="password">New password</label><input id="password" name="password" type="password" minLength={8} required autoComplete="new-password" className="field" /></div><button className="btn-yellow btn-sm">Update password</button></form>
    <div className="lg:col-span-2" aria-live="polite">{msg && <p className="border-2 border-black bg-mint p-3">{msg}</p>}{err && <p role="alert" className="border-2 border-black bg-pink p-3">{err}</p>}</div></div>);
}
