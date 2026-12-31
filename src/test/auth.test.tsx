import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ signUp: vi.fn(), signInWithPassword: vi.fn(), resetPasswordForEmail: vi.fn(), signOut: vi.fn(), navigate: vi.fn(), cancelQueries: vi.fn(), clear: vi.fn(), session: null as unknown }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: mocks } }));
vi.mock("@/integrations/lovable", () => ({ lovable: { auth: { signInWithOAuth: vi.fn() } } }));
vi.mock("@/components/auth/AuthProvider", () => ({ useAuth: () => ({ session: mocks.session, loading: false }) }));
vi.mock("@tanstack/react-router", () => ({ useNavigate: () => mocks.navigate, Link: ({ children }: { children: React.ReactNode }) => <a>{children}</a> }));
vi.mock("@tanstack/react-query", () => ({ useQueryClient: () => ({ cancelQueries: mocks.cancelQueries, clear: mocks.clear }) }));
import { AuthForm } from "@/components/auth/AuthForm";
afterEach(cleanup);
beforeEach(() => { vi.clearAllMocks(); mocks.session = null; });
function credentials() {
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "person@example.com" } });
  fireEvent.change(screen.getByLabelText("Password"), { target: { value: "long-password" } });
}
describe("Account flows", () => {
  it("requires email confirmation when signup returns no session", async () => {
    mocks.signUp.mockResolvedValue({ data: { session: null }, error: null });
    render(<AuthForm />); fireEvent.click(screen.getByText("Create an account")); credentials();
    fireEvent.click(screen.getByRole("button", { name: /^Create account$/ }));
    expect(await screen.findByRole("status")).toHaveTextContent("Check your email to confirm");
    expect(mocks.navigate).not.toHaveBeenCalled();
    expect(mocks.signUp).toHaveBeenCalledWith({ email: "person@example.com", password: "long-password", options: { emailRedirectTo: window.location.origin } });
  });
  it("returns to the presentation after successful email sign-in", async () => {
    mocks.signInWithPassword.mockResolvedValue({ error: null }); render(<AuthForm />); credentials();
    fireEvent.click(screen.getByRole("button", { name: /^Sign in$/ }));
    await waitFor(() => expect(mocks.navigate).toHaveBeenCalledWith({ to: "/" }));
  });
  it("does not navigate on rejected credentials", async () => {
    mocks.signInWithPassword.mockResolvedValue({ error: new Error("Invalid login credentials") }); render(<AuthForm />); credentials();
    fireEvent.click(screen.getByRole("button", { name: /^Sign in$/ }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Invalid login credentials"); expect(mocks.navigate).not.toHaveBeenCalled();
  });
  it("sends reset links to the public recovery page", async () => {
    mocks.resetPasswordForEmail.mockResolvedValue({ error: null }); render(<AuthForm />); fireEvent.click(screen.getByText("Forgot password?"));
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "person@example.com" } }); fireEvent.click(screen.getByRole("button", { name: "Send reset link" }));
    await screen.findByRole("status"); expect(mocks.resetPasswordForEmail).toHaveBeenCalledWith("person@example.com", { redirectTo: `${window.location.origin}/reset-password` });
  });
  it("clears cached data before signing out and replaces history", async () => {
    mocks.session = { user: { email: "person@example.com" } }; mocks.signOut.mockResolvedValue({ error: null }); render(<AuthForm />);
    fireEvent.click(screen.getByRole("button", { name: /^Sign out$/ }));
    await waitFor(() => expect(mocks.navigate).toHaveBeenCalledWith({ to: "/auth", replace: true }));
    expect(mocks.cancelQueries.mock.invocationCallOrder[0]).toBeLessThan(mocks.clear.mock.invocationCallOrder[0]!);
    expect(mocks.clear.mock.invocationCallOrder[0]).toBeLessThan(mocks.signOut.mock.invocationCallOrder[0]!);
  });
});
