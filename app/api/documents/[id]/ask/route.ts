import { z } from "zod";
import { json, requireUser, errMsg } from "@/lib/api";
import { askDocument } from "@/lib/gemini";
const body = z.object({ question: z.string().min(1).max(2000) });
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const { sb, user } = await requireUser(); if (!user) return json({ error: "Not signed in" }, 401);
  const p = body.safeParse(await req.json().catch(() => ({}))); if (!p.success) return json({ error: "Enter a question (max 2000 characters)" }, 400);
  const { data: doc } = await sb.from("documents").select("markdown,status").eq("id", id).maybeSingle();
  if (!doc) return json({ error: "Not found" }, 404);
  if (!doc.markdown) return json({ error: "Process this document first" }, 409);
  try {
    const { data: hist } = await sb.from("messages").select("role,content").eq("document_id", id).order("created_at", { ascending: true }).limit(20);
    const answer = await askDocument(doc.markdown, p.data.question, hist ?? []);
    await sb.from("messages").insert([{ user_id: user.id, document_id: id, role: "user", content: p.data.question }, { user_id: user.id, document_id: id, role: "assistant", content: answer }]);
    return json({ answer });
  } catch (e) { return json({ error: errMsg(e) }, 500); }
}
