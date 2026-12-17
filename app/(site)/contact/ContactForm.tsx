"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/browser";
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const f = new FormData(e.currentTarget);
    const { error } = await supabaseBrowser().from("contact_messages").insert({ name: f.get("name"), email: f.get("email"), company: f.get("company") || null, topic: f.get("topic"), message: f.get("message") });
    setState(error ? "error" : "done");
  }
  if (state === "done") return <div className="card bg-mint p-8"><h3 className="text-2xl font-extrabold">Message sent.</h3><p className="mt-2">Thanks. We will reply to the email you gave us.</p></div>;
  return (<form onSubmit={submit} className="card space-y-4 bg-white p-8">
    <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="name">Name</label><input id="name" name="name" required className="field" /></div><div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" required className="field" /></div></div>
    <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="company">Company</label><input id="company" name="company" className="field" /></div><div><label className="label" htmlFor="topic">Topic</label><select id="topic" name="topic" className="field"><option>Sales</option><option>Support</option><option>Partnership</option><option>Other</option></select></div></div>
    <div><label className="label" htmlFor="message">How can we help?</label><textarea id="message" name="message" required rows={5} className="field" /></div>
    {state === "error" && <p className="border-2 border-black bg-pink p-3 text-sm">Could not send your message. Please try again.</p>}
    <button disabled={state === "sending"} className="btn-yellow disabled:opacity-60">{state === "sending" ? "Sending…" : "Send message"}</button></form>);
}
