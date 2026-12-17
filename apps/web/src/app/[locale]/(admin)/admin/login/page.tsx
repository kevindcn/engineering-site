import { getTranslations, setRequestLocale } from "next-intl/server";
import { AuthPanel } from "@/components/features/auth/auth-panel";
import { Link } from "@/i18n/navigation";

export default async function AdminLoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tCommon = await getTranslations("common");

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[var(--container)] flex-col justify-center px-4 py-12 md:px-6">
      <div className="mx-auto w-full max-w-md space-y-6">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-base text-muted hover:text-ink"
        >
          ← {tCommon("backToHome")}
        </Link>
        <AuthPanel />
      </div>
    </main>
  );
}

