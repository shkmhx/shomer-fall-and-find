import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "./AuthProvider";

type Mode = "signin" | "signup" | "forgot";
export function AuthForm() {
  const { session, loading } = useAuth();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  function changeMode(next: Mode) { setMode(next); setError(""); setMessage(""); setPassword(""); }
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
        if (error) throw error;
        setMessage("If an account exists for this email, you’ll receive a password-reset link.");
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: window.location.origin } });
        if (error) throw error;
        if (data.session) await navigate({ to: "/" });
        else setMessage("Check your email to confirm your account before signing in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        await navigate({ to: "/" });
      }
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to continue. Please try again."); }
    finally { setBusy(false); }
  }
  async function social(provider: "google" | "lovable") {
    setBusy(true); setError("");
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin });
      if (result.error) throw result.error;
      if (!("redirected" in result && result.redirected)) await navigate({ to: "/" });
    } catch (err) { setError(err instanceof Error ? err.message : "Sign-in failed. Please try again."); }
    finally { setBusy(false); }
  }
  async function signOut() {
    setBusy(true); setError("");
    try {
      await queryClient.cancelQueries(); queryClient.clear();
      const { error } = await supabase.auth.signOut(); if (error) throw error;
      await navigate({ to: "/auth", replace: true });
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to sign out."); }
    finally { setBusy(false); }
  }
  if (loading) return <p role="status" className="text-muted-foreground">Loading your account…</p>;
  if (session) return <div className="space-y-6"><h1 className="font-display text-4xl font-bold">My account</h1><p className="break-all text-muted-foreground">Signed in as {session.user.email}</p>{error && <p role="alert" className="text-signal">{error}</p>}<Button onClick={signOut} disabled={busy} className="h-12 w-full">{busy ? "Signing out…" : "Sign out"}</Button><Link to="/" className="block text-center text-safe underline">Back to presentation</Link></div>;
  return <div className="space-y-6">
    <div><h1 className="font-display text-4xl font-bold">{mode === "signup" ? "Create your account" : mode === "forgot" ? "Reset your password" : "Welcome back"}</h1><p className="mt-3 text-muted-foreground">{mode === "signup" ? "Join Shomer with your email or a connected account." : mode === "forgot" ? "We’ll send a secure reset link to your email." : "Sign in to your Shomer account."}</p></div>
    {mode !== "forgot" && <div className="space-y-3">
      <Button type="button" variant="outline" disabled={busy} onClick={() => social("google")} className="h-12 w-full gap-[10px] border-[#8E918F] bg-[#131314] px-3 text-sm font-medium text-[#E3E3E3] hover:bg-[#202022] hover:text-[#E3E3E3]">
        <GoogleMark />Continue with Google
      </Button>
      <Button type="button" variant="outline" disabled={busy} onClick={() => social("lovable")} className="h-12 w-full"><LovableMark className="size-[18px]" />Continue with Lovable</Button>
      <div className="flex items-center gap-4 py-1 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or use email<span className="h-px flex-1 bg-border" /></div>
    </div>}
    <form onSubmit={submit} className="space-y-5">
      <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} disabled={busy} className="h-12" /></div>
      {mode !== "forgot" && <div className="space-y-2"><Label htmlFor="password">Password</Label><Input id="password" type="password" required minLength={mode === "signup" ? 8 : undefined} autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={e => setPassword(e.target.value)} disabled={busy} className="h-12" />{mode === "signup" && <p className="text-xs text-muted-foreground">Use at least 8 characters.</p>}</div>}
      {error && <p role="alert" className="text-sm text-signal">{error}</p>}{message && <p role="status" className="rounded-lg border border-safe/30 bg-safe/10 p-4 text-sm text-safe">{message}</p>}
      <Button type="submit" disabled={busy} className="h-12 w-full">{busy ? "Please wait…" : mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset link" : "Sign in"}</Button>
    </form>
    <div className="space-y-3 text-center text-sm">{mode === "signin" && <button type="button" disabled={busy} onClick={() => changeMode("forgot")} className="text-muted-foreground underline">Forgot password?</button>}<p><button type="button" disabled={busy} onClick={() => changeMode(mode === "signin" ? "signup" : "signin")} className="text-safe underline">{mode === "signin" ? "Create an account" : "Already have an account? Sign in"}</button></p></div>
  </div>;
}
function GoogleMark() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>;
}
