import Link from "next/link";
export default function Ticker() {
  const item = (<Link href="/product/parse" className="mx-10 inline-flex items-center gap-3 whitespace-nowrap text-lg font-medium"><span className="bg-yellow px-1.5 text-sm font-black">NEW</span>Read more: PaperPipe now parses scans, forms and tables into structured data</Link>);
  return (
    <div className="overflow-hidden bg-ticker py-3 text-black" aria-label="Announcement">
      <div className="marquee flex w-max">{[0, 1, 2, 3].map((i) => <span key={i}>{item}</span>)}</div>
    </div>
  );
}
