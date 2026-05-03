import { getTranslations } from "next-intl/server";

export async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className="border-t border-[var(--border)] px-4 py-10 md:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-center text-sm text-[var(--muted)] md:flex-row md:justify-between md:text-left">
        <p>{t("rights")}</p>
        <p className="text-xs opacity-80">{t("note")}</p>
      </div>
    </footer>
  );
}
