import { PDFDocument } from "pdf-lib";
export async function countPages(mime: string, bytes: Buffer): Promise<number> {
  if (mime === "application/pdf") {
    try { return (await PDFDocument.load(bytes, { ignoreEncryption: true })).getPageCount(); } catch { return 1; }
  }
  if (mime.startsWith("text/")) return Math.max(1, Math.ceil(bytes.length / 3000));
  return 1;
}
