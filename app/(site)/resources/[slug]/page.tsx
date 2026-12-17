import { notFound } from "next/navigation";
import Link from "next/link";
import { FinalCTA } from "@/components/site/Sections";
import { ARTICLES } from "@/lib/content";
export const generateStaticParams = () => ARTICLES.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const a = ARTICLES.find((x) => x.slug === slug); return { title: a?.title, description: a?.summary }; }
export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const a = ARTICLES.find((x) => x.slug === slug); if (!a) notFound();
  return (<><section className="bg-hero-grad py-20"><div className="wrap max-w-4xl"><Link href="/resources" className="font-semibold underline">← All resources</Link><p className="mt-8"><span className="tag-sky">{a.tag}</span></p><h1 className="display mt-6 text-5xl sm:text-7xl">{a.title}</h1><p className="lead mt-6">{a.summary}</p><p className="mt-4 text-sm font-semibold">{a.read} read</p></div></section>
    <article className="py-16"><div className="wrap max-w-3xl space-y-6 text-xl leading-relaxed">{a.body.map((p, i) => <p key={i}>{p}</p>)}</div></article><FinalCTA /></>);
}
