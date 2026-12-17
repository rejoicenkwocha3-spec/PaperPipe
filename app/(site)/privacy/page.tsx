export const metadata = { title: "Privacy Policy" };
export default function Privacy() {
  return (<section className="py-20"><div className="wrap max-w-3xl space-y-5 text-lg"><h1 className="display text-6xl">Privacy Policy</h1>
    <p><b>What we collect.</b> Account details (email, optional name and company), the documents you upload, results generated from them, and usage counts.</p>
    <p><b>How we use it.</b> To run the service, enforce plan limits, provide support, and secure the platform.</p>
    <p><b>Processors.</b> Supabase (authentication, database, storage), Google Gemini (document processing) and Stripe (payments).</p>
    <p><b>Retention and deletion.</b> You can delete documents at any time. Contact us to delete your account.</p>
    <p><b>Security.</b> See our Security page for how data is isolated and protected.</p>
    <p className="text-sm text-[#666]">Template text for review by your legal counsel before launch.</p></div></section>);
}
