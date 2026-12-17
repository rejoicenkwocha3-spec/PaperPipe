import { json, requireUser, errMsg } from "@/lib/api";
import { ACCEPTED_TYPES, MAX_FILE_BYTES } from "@/lib/plans";
import { countPages } from "@/lib/pages";

const EXT: Record<string, string> = { pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", txt: "text/plain", csv: "text/csv", html: "text/html", htm: "text/html", md: "text/markdown" };

export async function POST(req: Request) {
  const { sb, user } = await requireUser(); if (!user) return json({ error: "Not signed in" }, 401);
  try {
    const form = await req.formData(); const file = form.get("file");
    if (!(file instanceof File)) return json({ error: "No file provided" }, 400);
    if (file.size === 0) return json({ error: "File is empty" }, 400);
    if (file.size > MAX_FILE_BYTES) return json({ error: "File is larger than 10 MB" }, 413);
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    const mime = ACCEPTED_TYPES.includes(file.type) ? file.type : EXT[ext];
    if (!mime) return json({ error: "Unsupported file type" }, 415);
    const bytes = Buffer.from(await file.arrayBuffer());
    const pages = await countPages(mime, bytes);
    const safe = file.name.replace(/[^\w.\-]+/g, "_").slice(0, 120);
    const path = `${user.id}/${crypto.randomUUID()}-${safe}`;
    const up = await sb.storage.from("documents").upload(path, bytes, { contentType: mime });
    if (up.error) return json({ error: `Upload failed: ${up.error.message}` }, 500);
    const { data, error } = await sb.from("documents").insert({ user_id: user.id, filename: file.name, mime_type: mime, size_bytes: file.size, storage_path: path, pages }).select().single();
    if (error) { await sb.storage.from("documents").remove([path]); return json({ error: error.message }, 500); }
    return json({ document: data }, 201);
  } catch (e) { return json({ error: errMsg(e) }, 500); }
}
