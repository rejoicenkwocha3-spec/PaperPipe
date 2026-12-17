import { Suspense } from "react";
import AuthForm from "@/components/site/AuthForm";
export const metadata = { title: "Get Started" };
export default function Page() { return <Suspense><AuthForm mode="signup" /></Suspense>; }
