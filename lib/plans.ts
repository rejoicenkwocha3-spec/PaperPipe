export type PlanId = "free" | "starter" | "growth" | "scale";
export interface Plan {
  id: PlanId; name: string; price: number; pages: number; blurb: string; features: string[];
  link?: string; amountCents: number; highlight?: boolean;
}
// Payment links are provided through env vars (see .env.example).
export const PLANS: Plan[] = [
  { id: "free", name: "Free", price: 0, amountCents: 0, pages: 25, blurb: "Try PaperPipe on your own files.",
    features: ["25 pages per month", "Parse to Markdown & JSON", "3 saved schemas", "Ask questions about any document", "CSV & JSON export"] },
  { id: "starter", name: "Starter", price: 47, amountCents: 4700, pages: 400, blurb: "For individuals and small teams automating a few document flows.",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER, features: ["400 pages per month", "Everything in Free", "20 saved schemas", "Batch processing", "Email support"] },
  { id: "growth", name: "Growth", price: 57, amountCents: 5700, pages: 1000, highlight: true, blurb: "For growing teams with steady document volume.",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH, features: ["1,000 pages per month", "Everything in Starter", "Unlimited schemas", "Webhook delivery of results"] },
  { id: "scale", name: "Scale", price: 97, amountCents: 9700, pages: 3000, blurb: "For operations teams running document pipelines daily.",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE, features: ["3,000 pages per month", "Everything in Growth", "Unlimited schemas", "Priority support", "Usage reporting"] },
];
export const planById = (id?: string | null) => PLANS.find((p) => p.id === id) ?? PLANS[0];
export const planByAmount = (cents: number) => PLANS.find((p) => p.amountCents === cents && p.id !== "free");
export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const ACCEPTED_TYPES = ["application/pdf", "image/png", "image/jpeg", "image/webp", "text/plain", "text/csv", "text/html", "text/markdown"];
