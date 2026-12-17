import { PageHero } from "@/components/site/Sections";
import ContactForm from "./ContactForm";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (<><section className="bg-hero-grad"><div className="wrap grid gap-12 py-20 lg:grid-cols-2"><div><span className="tag-sky">Contact</span><h1 className="display mt-8 text-6xl sm:text-8xl">Talk to a human.</h1><p className="lead mt-8 max-w-lg">Questions about plans, volumes or a tricky document type? Send us a note and we will get back to you.</p></div><ContactForm /></div></section></>);
}
