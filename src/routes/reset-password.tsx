import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [{ title: "Reset password | Shomer" }, { name: "description", content: "Set a new password for your Shomer account." }, { property: "og:title", content: "Reset password | Shomer" }, { property: "og:description", content: "Set a new password for your Shomer account." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: ResetPassword,
});
function ResetPassword() {
  const { session, loading, recovery } = useAuth();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault(); setError("");
    if (password !== confirm) { setError("Passwords do not match."); return; }
    setBusy(true);
    try { const { error } = await supabase.auth.updateUser({ password }); if (error) throw error; setDone(true); }
    catch (err) { setError(err instanceof Error ? err.message : "Unable to update your password."); }
    finally { setBusy(false); }
  }
  return <main dir="ltr" lang="en" className="flex min-h-screen items-center justify-center bg-ink-flip px-5 py-12"><section className="w-full max-w-md space-y-6 rounded-3xl border border-border bg-card p-8"><h1 className="font-display text-4xl font-bold">Set a new password</h1>{loading ? <p role="status">Checking reset link…</p> : done ? <><p role="status" className="text-safe">Your password has been updated.</p><Link to="/" className="text-safe underline">Back to presentation</Link></> : !session || !recovery ? <><p role="alert">Open the password-reset link from your email. If it has expired, request a new one.</p><Link to="/auth" className="text-safe underline">Return to sign in</Link></> : <form onSubmit={submit} className="space-y-5"><div className="space-y-2"><Label htmlFor="new-password">New password</Label><Input id="new-password" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} disabled={busy} className="h-12" /></div><div className="space-y-2"><Label htmlFor="confirm-password">Confirm password</Label><Input id="confirm-password" type="password" required minLength={8} autoComplete="new-password" value={confirm} onChange={e => setConfirm(e.target.value)} disabled={busy} className="h-12" /></div>{error && <p role="alert" className="text-signal">{error}</p>}<Button type="submit" disabled={busy} className="h-12 w-full">{busy ? "Updating…" : "Update password"}</Button></form>}</section></main>;
}
