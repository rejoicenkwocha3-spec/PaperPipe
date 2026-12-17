import { requireUser } from "@/lib/api";
const cell = (v: unknown) => { let s = v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v); if (/^[=+\-@]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; }; // neutralise CSV formula injection
export async function GET() {
  const { sb, user } = await requireUser(); if (!user) return new Response("Unauthorized", { status: 401 });
  const { data } = await sb.from("extractions").select("id,schema_name,result,created_at,documents(filename)").order("created_at", { ascending: false }).limit(5000);
  const rows = (data ?? []) as unknown as { id: string; schema_name: string; result: Record<string, unknown>; created_at: string; documents: { filename: string } | null }[];
  const keys = [...new Set(rows.flatMap((r) => Object.keys(r.result ?? {})))];
  const head = ["document", "schema", "extracted_at", ...keys];
  const lines = [head.map(cell).join(",")].concat(rows.map((r) => [r.documents?.filename, r.schema_name, r.created_at, ...keys.map((k) => r.result?.[k])].map(cell).join(",")));
  return new Response(lines.join("\n"), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="paperpipe-extractions.csv"' } });
}
