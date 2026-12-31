import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth/AuthForm";
export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign in | Shomer" }, { name: "description", content: "Create your Shomer account or sign in securely." }, { property: "og:title", content: "Sign in | Shomer" }, { property: "og:description", content: "Create your Shomer account or sign in securely." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: AuthPage,
});
function AuthPage() {
  return <main dir="ltr" lang="en" className="flex min-h-screen flex-col items-center justify-center bg-ink-flip px-5 py-12 text-foreground"><div className="w-full max-w-md"><Link to="/" className="mb-8 inline-block text-sm text-muted-foreground">← Back to presentation</Link><section className="rounded-3xl border border-border bg-card/90 p-6 shadow-2xl sm:p-9"><p className="mb-8 text-sm font-bold tracking-[0.25em] text-signal">SHOMER</p><AuthForm /></section></div></main>;
}
