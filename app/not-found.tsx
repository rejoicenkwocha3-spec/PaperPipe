import Link from "next/link";
export default function NotFound() {
  return (<div className="flex min-h-screen flex-col items-center justify-center bg-hero-grad px-5 text-center"><p className="display text-[120px]">404</p><p className="lead">That page is not in the pipe.</p><Link href="/" className="btn-yellow mt-8">Back home</Link></div>);
}
