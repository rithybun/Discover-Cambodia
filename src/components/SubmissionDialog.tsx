"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";

interface SubmissionDialogProps {
  open: boolean;
  onShareAnother: () => void;
}

export function SubmissionDialog({
  open,
  onShareAnother,
}: SubmissionDialogProps) {
  const { t } = useLanguage();
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="submission-dialog-title"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--sds-color-background-utilities-scrim)] p-[var(--sds-size-space-400)] backdrop-blur-[2px]"
    >
      <div className="w-full max-w-[600px] rounded-[var(--sds-size-radius-200)] border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)] p-[var(--sds-size-space-800)] shadow-[0px_16px_16px_0px_var(--sds-color-black-200),0px_4px_4px_0px_var(--sds-color-black-100)]">
        <div className="flex flex-col gap-[var(--sds-size-space-600)]">
          <div className="flex flex-col gap-[var(--sds-size-space-300)] text-[var(--sds-color-text-default-default)]">
            <h2
              id="submission-dialog-title"
              className="font-sans text-[length:var(--sds-typography-heading-size-base)] font-semibold leading-[1.2] tracking-[-0.4px]"
            >
              {t.newStory.dialogTitle}
            </h2>
            <p className="font-sans text-[length:var(--sds-typography-body-size-medium)] font-normal leading-[1.4]">
              {t.newStory.dialogBody}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-[var(--sds-size-space-400)]">
            <button
              type="button"
              onClick={onShareAnother}
              className="cursor-pointer rounded-[var(--sds-size-radius-full)] p-[var(--sds-size-space-300)] font-sans text-[length:var(--sds-typography-body-size-medium)] font-normal leading-none text-[var(--sds-color-text-neutral-default)] transition-colors hover:bg-[var(--sds-color-background-default-secondary)]"
            >
              {t.newStory.shareAnother}
            </button>
            <Link
              href="/"
              className="rounded-[var(--sds-size-radius-full)] border border-[var(--sds-color-border-brand-default)] bg-[var(--sds-color-background-brand-default)] p-[var(--sds-size-space-300)] font-sans text-[length:var(--sds-typography-body-size-medium)] font-normal leading-none text-[var(--sds-color-text-brand-on-brand)] transition-colors hover:bg-[var(--sds-color-background-brand-hover)]"
            >
              {t.newStory.backToHome}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
