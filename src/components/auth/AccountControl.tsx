import { Link } from "@tanstack/react-router";
import { UserRound } from "lucide-react";
import { useAuth } from "./AuthProvider";

export function AccountControl() {
  const { session, loading } = useAuth();
  return <Link to="/auth" dir="ltr" aria-label={session ? "My account" : "Sign in"} className="no-print absolute left-5 top-5 z-40 inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card/90 px-4 text-sm text-foreground shadow-lg backdrop-blur-md focus-visible:ring-2 focus-visible:ring-signal">
    <UserRound size={18} aria-hidden="true" />{loading ? "Account" : session ? "My account" : "Sign in"}
  </Link>;
}
