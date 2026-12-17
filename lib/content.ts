export interface Feature { title: string; body: string; icon: string }
export interface ProductPage { slug: string; name: string; tag: string; headline: string; sub: string; color: string; features: Feature[]; steps: string[]; faq: [string, string][] }

export const PRODUCTS: ProductPage[] = [
  { slug: "parse", name: "Parse", tag: "Parse your documents", color: "bg-pink",
    headline: "Read every page the way a person would.", sub: "PaperPipe turns PDFs, scans and photos into clean Markdown with headings, lists and tables intact, so nothing downstream has to guess at layout.",
    features: [
      { icon: "parse", title: "Reading order that makes sense", body: "Multi-column layouts, sidebars and footnotes come out in the order a human would read them, not in the order the PDF stores them." },
      { icon: "table", title: "Tables stay tables", body: "Merged cells and multi-line rows are rebuilt as Markdown tables, so totals and line items still line up." },
      { icon: "check", title: "Checkboxes and marks", body: "Ticked and empty boxes are transcribed as [x] and [ ], so form answers are never lost." },
      { icon: "layers", title: "Scans and photos", body: "Upload a phone photo or a flatbed scan. Text recognition is built into the same step." },
      { icon: "doc", title: "Plain text and HTML", body: "TXT, CSV, Markdown and HTML files go through the same pipeline and the same outputs." },
      { icon: "bolt", title: "Stored for later", body: "Every parsed document is saved to your workspace, ready to extract from or question again." }],
    steps: ["Upload a PDF, image or text file", "PaperPipe reads the layout and text", "Review the Markdown in your workspace", "Extract fields or export the result"],
    faq: [["Which file types can I parse?", "PDF, PNG, JPG, WEBP, TXT, CSV, Markdown and HTML, up to 10 MB each."], ["How are pages counted?", "PDFs count one credit per page. Images count one. Long text files count one per roughly 3,000 characters."], ["Is the result editable?", "Yes. You can copy or download the Markdown and edit it anywhere."]] },
  { slug: "extract", name: "Extract", tag: "Extract exact fields", color: "bg-yellow",
    headline: "Tell us the fields. Get back exactly those fields.", sub: "Define a schema once, name each field, give it a type and describe it. PaperPipe returns validated JSON for every document you run through it.",
    features: [
      { icon: "extract", title: "Your schema, your names", body: "Fields are named the way your database names them. No renaming step between PaperPipe and your system." },
      { icon: "check", title: "Typed output", body: "Strings, numbers, booleans, dates and lists are enforced at the model response level, not patched afterwards." },
      { icon: "shield", title: "Null instead of a guess", body: "If a value is not in the document, you get null. We would rather be empty than wrong." },
      { icon: "layers", title: "Reusable templates", body: "Start from invoice, receipt, form and contract templates, or save your own." },
      { icon: "table", title: "Per-document history", body: "Every run is stored with the schema used, so you can compare results over time." },
      { icon: "export", title: "CSV and JSON", body: "Download a single extraction or every extraction in your workspace." }],
    steps: ["Pick or build a schema", "Choose a processed document", "Run the extraction", "Copy, download or send the JSON"],
    faq: [["Can I change a schema later?", "Yes. Past extractions keep the schema name they were run with."], ["What if a field is missing?", "It is returned as null, never invented."], ["How many schemas can I save?", "Free accounts keep 3. Starter keeps 20. Growth and Scale are unlimited."]] },
  { slug: "ask", name: "Ask", tag: "Ask your documents", color: "bg-sky",
    headline: "Ask a question. Get an answer from the page.", sub: "Chat with any processed document. Answers come only from its content, and when the document does not say, PaperPipe tells you so.",
    features: [
      { icon: "chat", title: "Grounded answers", body: "Responses are restricted to the document text. No outside facts slipping in." },
      { icon: "book", title: "Follow-up questions", body: "Conversation history is kept per document, so follow-ups work the way you expect." },
      { icon: "key", title: "Private by default", body: "Your questions and answers are stored in your workspace and visible only to you." },
      { icon: "bolt", title: "Instant after parsing", body: "Once a document is parsed, asking costs no extra page credits." }],
    steps: ["Open a processed document", "Type your question", "Read the answer", "Keep asking, or extract the data"],
    faq: [["Does asking use my page credits?", "No. Credits are used when a document is parsed or extracted."], ["Can it answer across documents?", "Today each conversation is scoped to one document."]] },
  { slug: "export", name: "Export", tag: "Export your data", color: "bg-mint",
    headline: "Take the data wherever it needs to go.", sub: "Download Markdown, JSON or CSV from any document or extraction, and drop it into the spreadsheet, database or workflow you already use.",
    features: [
      { icon: "export", title: "JSON for systems", body: "Clean, typed JSON that maps straight to your tables and APIs." },
      { icon: "table", title: "CSV for spreadsheets", body: "One row per extraction, one column per field. Opens in any spreadsheet." },
      { icon: "doc", title: "Markdown for knowledge bases", body: "Parsed documents export as Markdown that search and AI tools can index." },
      { icon: "plug", title: "Webhooks", body: "On Growth and Scale, every processed document and extraction is POSTed to your URL with a signed payload." }],
    steps: ["Open a document or extraction", "Choose a format", "Download or copy", "Load it into your tool"],
    faq: [["Can I export everything at once?", "Yes. The Extractions page exports every result as one CSV."], ["Are exports watermarked?", "Never."]] },
];

export interface Solution { slug: string; name: string; headline: string; sub: string; docs: string[]; outcomes: Feature[]; fields: string[] }
export const SOLUTIONS: Solution[] = [
  { slug: "finance", name: "Finance & accounting", headline: "Close the books without retyping invoices.", sub: "Capture vendor, dates, line items and totals from invoices, receipts and statements, and hand them to your accounting tool as structured rows.",
    docs: ["Invoices", "Receipts", "Bank statements", "Purchase orders"], fields: ["vendor_name", "invoice_number", "invoice_date", "total_due", "line_items"],
    outcomes: [{ icon: "table", title: "Line items intact", body: "Descriptions and amounts are extracted as a list, ready for reconciliation." }, { icon: "check", title: "Consistent fields", body: "Every vendor format maps to the same schema." }, { icon: "bolt", title: "Hours back each week", body: "Replace manual entry with review of already-filled data." }] },
  { slug: "healthcare", name: "Healthcare", headline: "Intake forms that fill the record for you.", sub: "Read patient intake forms, referral letters and lab reports, including ticked boxes and handwritten-style scans, and return fields ready for your system.",
    docs: ["Intake forms", "Referral letters", "Lab reports", "Consent forms"], fields: ["patient_name", "date_of_birth", "medications", "allergies", "consent_given"],
    outcomes: [{ icon: "check", title: "Checkbox aware", body: "Selected options become true values, not ambiguous text." }, { icon: "shield", title: "Isolated storage", body: "Each account's files are private to that account." }, { icon: "layers", title: "Scans welcome", body: "Phone photos and faxed scans are read like any other file." }] },
  { slug: "legal", name: "Legal & compliance", headline: "Find the clause. Skip the scroll.", sub: "Pull parties, dates, renewal terms and obligations out of contracts and policies, then ask follow-up questions in plain language.",
    docs: ["Contracts", "NDAs", "Policies", "Regulatory filings"], fields: ["parties", "effective_date", "term_months", "renewal_terms", "governing_law"],
    outcomes: [{ icon: "chat", title: "Ask the contract", body: "Questions are answered only from the document, with a clear \"not stated\" when it is silent." }, { icon: "extract", title: "Key terms table", body: "Build a one-line-per-contract view across your whole archive." }, { icon: "shield", title: "Never guessed", body: "Missing terms are null so a gap is visible, not hidden." }] },
  { slug: "logistics", name: "Logistics", headline: "Move paperwork as fast as freight.", sub: "Turn bills of lading, delivery notes and customs forms into shipment records with consignee, weights, references and dates.",
    docs: ["Bills of lading", "Delivery notes", "Packing lists", "Customs forms"], fields: ["shipper", "consignee", "reference_number", "gross_weight", "delivery_date"],
    outcomes: [{ icon: "table", title: "Multi-line goods", body: "Goods tables come through as structured lists." }, { icon: "bolt", title: "Same-day handling", body: "Documents are processed as soon as they are uploaded." }, { icon: "export", title: "Straight to your TMS", body: "Export JSON or CSV for import." }] },
  { slug: "insurance", name: "Insurance", headline: "Claims intake without the data-entry queue.", sub: "Read claim forms, policy schedules and adjuster notes into consistent records, and flag what is missing before a claim moves forward.",
    docs: ["Claim forms", "Policy schedules", "Adjuster reports", "Certificates"], fields: ["policy_number", "claimant", "loss_date", "claimed_amount", "description"],
    outcomes: [{ icon: "check", title: "Completeness at a glance", body: "Null fields show exactly what is missing from a submission." }, { icon: "layers", title: "Mixed formats", body: "PDFs, photos and plain text arrive in one pipeline." }, { icon: "chart", title: "Usage you can see", body: "Track pages processed each month." }] },
];

export interface Article { slug: string; title: string; tag: string; read: string; summary: string; body: string[] }
export const ARTICLES: Article[] = [
  { slug: "why-pdfs-break-parsers", title: "Why PDFs break most parsers", tag: "Guide", read: "5 min", summary: "A PDF stores where characters sit on a page, not what they mean.",
    body: ["A PDF is a set of drawing instructions. It says put this glyph at these coordinates, and nothing about paragraphs, columns or tables. Simple text extraction concatenates glyphs in storage order, which is why two-column papers come out interleaved.", "A layout-aware approach reads the page visually first, decides reading order, then transcribes. That is the approach PaperPipe uses, and it is why tables and checkboxes survive.", "When evaluating any parser, test with your ugliest documents first: scans, forms with boxes, and tables with merged cells. Clean documents tell you very little."] },
  { slug: "designing-an-extraction-schema", title: "Designing an extraction schema that stays useful", tag: "Playbook", read: "6 min", summary: "Name fields like your database, describe them like a colleague, and let null mean null.",
    body: ["Start from the destination. If the data is going into a table, use that table's column names, so there is no mapping step later.", "Describe each field the way you would brief a new teammate. A description such as the invoice total including tax, in the document currency removes ambiguity that a bare name leaves open.", "Allow missing values. A schema that forces an answer invites guesses. Null is information: it tells your team where a human needs to look."] },
  { slug: "checkboxes-and-forms", title: "Getting checkboxes and forms right", tag: "Guide", read: "4 min", summary: "Forms hide meaning in boxes. Here is how to keep it.",
    body: ["On a form, the answer is often a mark, not text. A ticked box beside Female is the value, and the word alone tells you nothing.", "PaperPipe transcribes marks as [x] and [ ] in Markdown and can return booleans or selected options in extraction.", "Always run a handful of real forms through your schema before going live, including a badly scanned one."] },
  { slug: "document-automation-checklist", title: "A checklist for your first document pipeline", tag: "Checklist", read: "7 min", summary: "Seven questions to answer before you automate anything.",
    body: ["1. What is the destination system and its field names? 2. What are the five ugliest document variants? 3. What does a human do today when a value is missing? 4. Who reviews exceptions? 5. How will you measure accuracy? 6. What is the volume per month? 7. What happens to the files afterwards?", "Start with one document type and one destination. Expand only when review time drops below the time it would take to type the data by hand."] },
  { slug: "handling-sensitive-documents", title: "Handling sensitive documents responsibly", tag: "Security", read: "5 min", summary: "Practical rules for files that contain personal or financial data.",
    body: ["Collect only the documents you need. Store them in a private bucket with per-user access rules. Delete what you no longer need.", "Keep processing credentials on the server, never in the browser, and review who in your team has access to exported data.", "Read how PaperPipe isolates accounts on the Security page, then decide whether your documents suit the plan you are on."] },
];

export const FAQ: [string, string][] = [
  ["What can PaperPipe read?", "PDFs, PNG, JPG and WEBP images, plus TXT, CSV, Markdown and HTML, up to 10 MB per file."],
  ["How does pricing work?", "Plans include a monthly page allowance. A PDF page, an image or roughly 3,000 characters of text equals one page. The Free plan includes 25 pages."],
  ["Are my documents private?", "Files are stored in a private bucket and protected by row-level security so only your account can read them."],
  ["Do I need to write code?", "No. The workspace lets you upload, parse, extract, ask and export without code."],
  ["Can I cancel anytime?", "Yes. Payments are handled by Stripe. You keep access until your subscription ends."],
  ["What happens if a value is not in the document?", "Extraction returns null for that field, never a guess."],
];
export const FORMATS = ["PDF", "PNG", "JPG", "WEBP", "TXT", "CSV", "MD", "HTML"];
