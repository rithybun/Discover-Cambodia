"use client";

import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { useLanguage } from "@/i18n/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <AppShell defaultCollapsed={false} topBarMode="default">
      <div className="mx-auto flex w-full max-w-[728px] flex-col gap-8 px-6 pb-16 pt-6">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-[16px] text-[var(--sds-color-text-brand-default)]">
            {t.contact.eyebrow}
          </p>
          <h1 className="font-sans text-[40px] font-bold leading-[1.2] tracking-[-0.96px] text-[var(--sds-color-text-default-default)] sm:text-[48px]">
            {t.contact.title}
          </h1>
        </div>

        <div className="flex flex-col gap-6 rounded-[16px] border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-secondary)] p-8">
          <div className="flex flex-col gap-1">
            <h2 className="font-sans text-[20px] font-semibold text-[var(--sds-color-text-default-default)]">
              {t.contact.deskTitle}
            </h2>
            <p className="font-sans text-[15px] text-[var(--sds-color-text-default-secondary)]">
              {t.contact.deskSubtitle}
            </p>
          </div>
          <div className="flex flex-col gap-3 font-sans text-[16px] text-[var(--sds-color-text-default-default)]">
            <p>
              <span className="font-semibold">{t.contact.emailLabel}</span>{" "}
              editorial@discovercambodia.example
            </p>
            <p>
              <span className="font-semibold">{t.contact.phoneLabel}</span> +855
              12 345 678
            </p>
            <p>
              <span className="font-semibold">{t.contact.locationLabel}</span>{" "}
              {t.contact.locationValue}
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/new-story"
              className="inline-flex rounded-full border border-[var(--sds-color-border-brand-default)] bg-[var(--sds-color-background-brand-default)] px-6 py-3 font-sans text-[16px] leading-none text-[var(--sds-color-text-brand-on-brand)] transition-colors hover:bg-[var(--sds-color-background-brand-hover)]"
            >
              {t.contact.ctaSubmit}
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
