import { json, requireUser } from "@/lib/api";
export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const { sb, user } = await requireUser(); if (!user) return json({ error: "Not signed in" }, 401);
  const { data: doc } = await sb.from("documents").select("storage_path").eq("id", id).maybeSingle();
  if (!doc) return json({ error: "Not found" }, 404);
  await sb.storage.from("documents").remove([doc.storage_path]);
  const { error } = await sb.from("documents").delete().eq("id", id);
  return error ? json({ error: error.message }, 500) : json({ ok: true });
}
