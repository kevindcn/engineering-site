import { getTranslations, setRequestLocale } from "next-intl/server";
import { webEnv } from "@/env";
import { Link } from "@/i18n/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tCommon = await getTranslations("common");
  const tHome = await getTranslations("home");
  const nextLocale = locale === "id" ? "en" : "id";

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-[var(--container)] items-center justify-between px-4 py-4 md:px-6">
          <span className="font-heading text-lg font-medium tracking-tight text-ink">
            {tCommon("siteTitle")}
          </span>
          <nav aria-label="Main navigation" className="flex items-center gap-4">
            <Link
              href="/"
              locale={nextLocale}
              className="inline-flex min-h-11 items-center border border-line px-4 text-base text-ink hover:bg-surface-alt"
            >
              {tCommon("switchLanguage")}
            </Link>
            <Link
              href="/admin/login"
              className="inline-flex min-h-11 items-center border border-ink bg-ink px-6 text-base text-surface hover:bg-navy"
            >
              {tCommon("goToAdminLogin")}
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[var(--container)] flex-1 px-4 py-16 md:px-6 md:py-24">
        <div className="max-w-3xl space-y-6">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 bg-accent" aria-hidden="true" />
            <p className="text-[length:var(--text-label)] uppercase tracking-wider text-muted">
              {tHome("eyebrow")}
            </p>
          </div>
          <h1 className="font-heading text-[length:var(--text-h2)] leading-tight tracking-tight font-light text-ink">
            {tHome("heading")}
          </h1>
          <p className="text-[length:var(--text-lead)] text-muted">{tHome("description")}</p>
        </div>

        <section
          aria-label={tHome("statusLabel")}
          className="mt-12 grid gap-6 border-t border-line pt-8 md:grid-cols-2"
        >
          <div className="border border-line bg-surface-alt p-6 space-y-2">
            <p className="text-[length:var(--text-label)] uppercase tracking-wider text-muted">
              {tHome("statusLabel")}
            </p>
            <p className="text-base font-medium text-ink">{tHome("webStatus")}</p>
          </div>
          <div className="border border-line bg-surface-alt p-6 space-y-2">
            <p className="text-[length:var(--text-label)] uppercase tracking-wider text-muted">
              {tHome("apiLinkLabel")}
            </p>
            <a
              href={`${webEnv.NEXT_PUBLIC_API_URL}/health`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center text-base font-medium text-ink underline underline-offset-4 hover:text-accent"
            >
              {webEnv.NEXT_PUBLIC_API_URL}/health
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

