"use client";

import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { useLanguage } from "@/i18n/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <AppShell defaultCollapsed={false} topBarMode="default">
      <div className="mx-auto flex w-full max-w-[728px] flex-col gap-8 px-6 pb-16 pt-6">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-[16px] text-[var(--sds-color-text-brand-default)]">
            {t.about.eyebrow}
          </p>
          <h1 className="font-sans text-[40px] font-bold leading-[1.2] tracking-[-0.96px] text-[var(--sds-color-text-default-default)] sm:text-[48px]">
            {t.about.title}
          </h1>
        </div>

        <div className="flex flex-col gap-5 font-sans text-[16px] leading-[1.6] text-[var(--sds-color-text-default-default)]">
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
        </div>

        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/new-story"
            className="rounded-full border border-[var(--sds-color-border-brand-default)] bg-[var(--sds-color-background-brand-default)] px-6 py-3 font-sans text-[16px] leading-none text-[var(--sds-color-text-brand-on-brand)] transition-colors hover:bg-[var(--sds-color-background-brand-hover)]"
          >
            {t.about.ctaShare}
          </Link>
          <Link
            href="/"
            className="rounded-full border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-secondary)] px-6 py-3 font-sans text-[16px] leading-none text-[var(--sds-color-text-default-default)] transition-colors hover:bg-[var(--sds-color-background-default-secondary-hover)]"
          >
            {t.about.ctaBrowse}
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
