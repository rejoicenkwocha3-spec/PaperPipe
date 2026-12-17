import Link from "next/link";
import Image from "next/image";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (<div className="flex min-h-screen flex-col bg-hero-grad">
    <header className="bg-black p-1.5"><Link href="/" className="flex w-fit items-center gap-2 px-3"><span className="flex h-12 w-14 items-center justify-center overflow-hidden rounded-sm bg-white"><Image src="/logo.jpg" alt="PaperPipe" width={490} height={356} className="h-12 w-auto object-cover" /></span><span className="text-xl font-extrabold text-white">PaperPipe</span></Link></header>
    <main className="flex flex-1 items-center justify-center px-5 py-12">{children}</main></div>);
}
