import { FinalCTA, PageHero } from "@/components/site/Sections";
import { ACCEPTED_TYPES, MAX_FILE_BYTES } from "@/lib/plans";
export const metadata = { title: "Documentation" };
const S = [
  ["Quick start", ["Create an account and sign in.", "Open Documents and upload a file.", "Press Process to parse it to Markdown.", "Open the document to extract fields, ask questions or export."]],
  ["Supported files", [`Types: ${ACCEPTED_TYPES.join(", ")}.`, `Max size: ${MAX_FILE_BYTES / 1024 / 1024} MB per file.`, "Scans and phone photos are supported."]],
  ["Page credits", ["PDF: 1 credit per page.", "Image: 1 credit.", "Text-based files: 1 credit per ~3,000 characters.", "Parsing and extraction consume credits. Asking questions does not.", "Allowances reset each calendar month."]],
  ["Schemas", ["A schema is a list of fields. Each has a name, a type (string, number, boolean, date, list) and a description.", "Use database-style names, e.g. invoice_number.", "Missing values are returned as null."]],
  ["Exports", ["Markdown from any document.", "JSON from any extraction.", "One CSV for all extractions from the Extractions page."]],
  ["Limits and honesty", ["Output is machine-generated. Review anything business-critical.", "Handwriting and very low-resolution scans may reduce accuracy."]],
] as const;
export default function Docs() {
  return (<><PageHero tag="Documentation" title="Everything you need to run your first document." />
    <section className="py-20"><div className="wrap grid gap-12 lg:grid-cols-[220px_1fr]">
      <nav className="hidden lg:block"><ul className="sticky top-28 space-y-2">{S.map(([t]) => <li key={t}><a href={`#${t.replace(/\W/g, "-")}`} className="font-semibold hover:underline">{t}</a></li>)}</ul></nav>
      <div className="space-y-14">{S.map(([t, items]) => <section key={t} id={t.replace(/\W/g, "-")}><h2 className="h3">{t}</h2><ul className="mt-5 list-disc space-y-2 pl-6 text-lg">{items.map((i) => <li key={i}>{i}</li>)}</ul></section>)}</div></div></section><FinalCTA /></>);
}
