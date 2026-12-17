"use client";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/browser";
export default function DeleteButton({ table, id, label = "Delete" }: { table: "schemas" | "extractions"; id: string; label?: string }) {
  const router = useRouter();
  return <button className="btn-pink btn-sm" onClick={async () => { if (!confirm("Delete this item?")) return; await supabaseBrowser().from(table).delete().eq("id", id); router.refresh(); }}>{label}</button>;
}
