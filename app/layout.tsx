import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "PaperPipe: We structure your unstructured documents", template: "%s | PaperPipe" },
  description: "Parse PDFs, forms, scans and tables into clean, structured data your workflows and agents can trust.",
  icons: { icon: "/logo.jpg" },
  openGraph: { title: "PaperPipe", description: "Turn documents into structured data.", images: ["/logo.jpg"] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
