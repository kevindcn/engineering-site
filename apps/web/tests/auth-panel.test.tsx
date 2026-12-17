import { fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it, vi } from "vitest";
import { AuthPanel } from "@/components/features/auth/auth-panel";
import idMessages from "@/messages/id.json";

const mockSignIn = vi.fn();
const mockSignUp = vi.fn();
const mockSignOut = vi.fn();
const mockRefetch = vi.fn();

vi.mock("@/lib/auth-client", () => ({
  authClient: {
    useSession: () => ({
      data: null,
      isPending: false,
      error: null,
      refetch: mockRefetch,
    }),
    signIn: { email: (...args: unknown[]) => mockSignIn(...args) },
    signUp: { email: (...args: unknown[]) => mockSignUp(...args) },
    signOut: () => mockSignOut(),
  },
}));

describe("AuthPanel", () => {
  it("renders sign-in form and shows validation error on empty submit", () => {
    render(
      <NextIntlClientProvider locale="id" messages={idMessages}>
        <AuthPanel />
      </NextIntlClientProvider>
    );

    expect(screen.getByRole("heading", { name: "Masuk ke Akun" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Masuk" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Periksa kembali isian formulir Anda.");
    expect(mockSignIn).not.toHaveBeenCalled();
  });

  it("switches to sign-up mode when toggle button is clicked", () => {
    render(
      <NextIntlClientProvider locale="id" messages={idMessages}>
        <AuthPanel />
      </NextIntlClientProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Belum punya akun? Daftar" }));
    expect(screen.getByRole("heading", { name: "Daftar Akun Baru" })).toBeInTheDocument();
    expect(screen.getByLabelText("Nama Lengkap")).toBeInTheDocument();
  });
});

