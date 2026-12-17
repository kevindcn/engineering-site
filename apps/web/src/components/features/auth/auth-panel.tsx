"use client";

import { signInSchema, signUpSchema } from "@repo/shared";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

type AuthMode = "signin" | "signup";

export function AuthPanel() {
  const t = useTranslations("auth");
  const { data: session, isPending, error: sessionError, refetch } = authClient.useSession();

  const [mode, setMode] = useState<AuthMode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    if (mode === "signin") {
      const parsed = signInSchema.safeParse({ email, password });
      if (!parsed.success) {
        setErrorMessage(t("validationError"));
        return;
      }

      setSubmitting(true);
      const result = await authClient.signIn.email({
        email: parsed.data.email,
        password: parsed.data.password,
      });
      setSubmitting(false);

      if (result.error) {
        setErrorMessage(result.error.message ?? t("validationError"));
        return;
      }

      setStatusMessage(t("successSignIn"));
      await refetch();
      return;
    }

    const parsed = signUpSchema.safeParse({ name, email, password });
    if (!parsed.success) {
      setErrorMessage(t("validationError"));
      return;
    }

    setSubmitting(true);
    const result = await authClient.signUp.email({
      name: parsed.data.name,
      email: parsed.data.email,
      password: parsed.data.password,
    });
    setSubmitting(false);

    if (result.error) {
      setErrorMessage(result.error.message ?? t("validationError"));
      return;
    }

    setStatusMessage(t("successSignUp"));
    await refetch();
  }

  async function handleSignOut() {
    setErrorMessage(null);
    setStatusMessage(null);
    setSubmitting(true);
    const result = await authClient.signOut();
    setSubmitting(false);

    if (result.error) {
      setErrorMessage(result.error.message ?? t("validationError"));
      return;
    }

    setStatusMessage(t("successSignOut"));
    await refetch();
  }

  if (isPending) {
    return (
      <div className="border border-line bg-surface-alt p-8" role="status" aria-live="polite">
        <p className="text-muted">{t("loadingSession")}</p>
      </div>
    );
  }

  if (session?.user) {
    const userRole = "role" in session.user && typeof session.user.role === "string"
      ? session.user.role
      : "visitor";

    return (
      <section className="border border-line bg-surface p-8 space-y-6">
        <div className="space-y-2">
          <p className="text-[length:var(--text-label)] uppercase tracking-wider text-accent">
            {t("eyebrow")}
          </p>
          <h1 className="font-heading text-[length:var(--text-h3)] font-normal text-ink">
            {t("signedInAs")}: {session.user.email}
          </h1>
          <p className="text-muted">
            {t("roleLabel")}: {userRole}
          </p>
        </div>

        {statusMessage ? (
          <p className="border border-success bg-surface-alt px-4 py-3 text-success" role="status">
            {statusMessage}
          </p>
        ) : null}

        {errorMessage ? (
          <p className="border border-danger bg-surface-alt px-4 py-3 text-danger" role="alert">
            {errorMessage}
          </p>
        ) : null}

        <Button variant="solid" onClick={handleSignOut} disabled={submitting}>
          {t("signOutButton")}
        </Button>
      </section>
    );
  }

  return (
    <section className="border border-line bg-surface p-8 space-y-6">
      <div className="space-y-2 border-b border-line pb-4">
        <p className="text-[length:var(--text-label)] uppercase tracking-wider text-accent">
          {t("eyebrow")}
        </p>
        <h1 className="font-heading text-[length:var(--text-h3)] font-normal text-ink">
          {mode === "signin" ? t("signInTitle") : t("signUpTitle")}
        </h1>
        <p className="text-muted">{t("noSession")}</p>
      </div>

      {sessionError ? (
        <p className="border border-danger bg-surface-alt px-4 py-3 text-danger" role="alert">
          {sessionError.message}
        </p>
      ) : null}

      {errorMessage ? (
        <p className="border border-danger bg-surface-alt px-4 py-3 text-danger" role="alert">
          {errorMessage}
        </p>
      ) : null}

      {statusMessage ? (
        <p className="border border-success bg-surface-alt px-4 py-3 text-success" role="status">
          {statusMessage}
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {mode === "signup" ? (
          <div className="space-y-2">
            <Label htmlFor="auth-name">{t("nameLabel")}</Label>
            <Input
              id="auth-name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        ) : null}

        <div className="space-y-2">
          <Label htmlFor="auth-email">{t("emailLabel")}</Label>
          <Input
            id="auth-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="auth-password">{t("passwordLabel")}</Label>
          <Input
            id="auth-password"
            name="password"
            type="password"
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button type="submit" variant="solid" disabled={submitting}>
            {mode === "signin" ? t("signInButton") : t("signUpButton")}
          </Button>
          <Button
            type="button"
            variant="link"
            onClick={() => {
              setErrorMessage(null);
              setStatusMessage(null);
              setMode(mode === "signin" ? "signup" : "signin");
            }}
          >
            {mode === "signin" ? t("switchToSignUp") : t("switchToSignIn")}
          </Button>
        </div>
      </form>
    </section>
  );
}

