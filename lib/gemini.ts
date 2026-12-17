import { GoogleGenAI } from "@google/genai";

export interface SchemaField { name: string; description?: string; type: "string" | "number" | "boolean" | "date" | "list" }

const client = () => {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY is not configured on the server.");
  return new GoogleGenAI({ apiKey: key });
};
const model = () => process.env.GEMINI_MODEL || "gemini-2.5-flash";

type Part = { inlineData: { mimeType: string; data: string } } | { text: string };
export function filePart(mime: string, bytes: Buffer): Part {
  if (mime.startsWith("text/")) return { text: `DOCUMENT CONTENT:\n${bytes.toString("utf8").slice(0, 200_000)}` };
  return { inlineData: { mimeType: mime, data: bytes.toString("base64") } };
}

export async function parseToMarkdown(part: Part): Promise<string> {
  const r = await client().models.generateContent({
    model: model(),
    contents: [{ role: "user", parts: [part, { text:
      "Convert this document to clean, faithful Markdown. Preserve reading order, headings, lists and tables (as Markdown tables). Transcribe checkboxes as [x] / [ ]. Do not summarize or add commentary. Output only the Markdown." }] }],
  });
  return (r.text ?? "").trim();
}

export async function extractFields(part: Part, fields: SchemaField[]): Promise<Record<string, unknown>> {
  const typeMap = { string: "STRING", number: "NUMBER", boolean: "BOOLEAN", date: "STRING", list: "ARRAY" } as const;
  const properties: Record<string, unknown> = {};
  for (const f of fields) {
    properties[f.name] = f.type === "list"
      ? { type: "ARRAY", items: { type: "STRING" }, nullable: true, description: f.description }
      : { type: typeMap[f.type], nullable: true, description: (f.description ?? "") + (f.type === "date" ? " (ISO 8601 date)" : "") };
  }
  const r = await client().models.generateContent({
    model: model(),
    contents: [{ role: "user", parts: [part, { text:
      "Extract the requested fields from this document. Use only what the document states; use null when a value is absent. Never guess." }] }],
    config: { responseMimeType: "application/json", responseSchema: { type: "OBJECT", properties, required: fields.map((f) => f.name) } as never },
  });
  return JSON.parse(r.text ?? "{}");
}

export async function askDocument(markdown: string, question: string, history: { role: string; content: string }[]): Promise<string> {
  const r = await client().models.generateContent({
    model: model(),
    contents: [
      { role: "user", parts: [{ text: `You answer questions strictly from the document below. If the answer is not in it, say so.\n\n<document>\n${markdown.slice(0, 300_000)}\n</document>` }] },
      ...history.slice(-8).map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
      { role: "user", parts: [{ text: question }] },
    ],
  });
  return (r.text ?? "").trim();
}
