"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { LOCALE_LABELS, type Locale } from "@/i18n/translations";

const LOCALES: Locale[] = ["en", "cn", "kh"];

interface LanguageSwitcherProps {
  variant?: "pill" | "globe";
}

export function LanguageSwitcher({ variant = "pill" }: LanguageSwitcherProps) {
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  if (variant === "globe") {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Select language"
          aria-expanded={open}
          className="flex cursor-pointer items-center justify-center rounded-[32px] border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-secondary)] p-2 transition-colors hover:bg-[var(--sds-color-background-default-secondary-hover)]"
        >
          <img
            src="/assets/globe.svg"
            alt=""
            width={16}
            height={16}
            className="sds-icon-adaptive size-4"
          />
        </button>

        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />
            <div
              role="menu"
              aria-label="Language options"
              className="absolute right-0 z-50 mt-2 flex min-w-[112px] flex-col rounded-[12px] border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)] p-1 shadow-[0px_12px_16px_0px_rgba(12,12,13,0.12)]"
            >
              {LOCALES.map((code) => {
                const active = locale === code;
                return (
                  <button
                    key={code}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() => {
                      setLocale(code);
                      setOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-[8px] px-3 py-2 font-sans text-[14px] font-semibold transition-colors ${
                      active
                        ? "bg-[var(--sds-color-background-brand-default)] text-[var(--sds-color-text-brand-on-brand)]"
                        : "text-[var(--sds-color-text-default-default)] hover:bg-[var(--sds-color-background-default-secondary)]"
                    }`}
                  >
                    <span>{LOCALE_LABELS[code]}</span>
                    {active && <span aria-hidden="true">✓</span>}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="flex items-start rounded-full border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-secondary)] p-[2px]"
    >
      {LOCALES.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            className={`flex w-[34px] cursor-pointer items-center justify-center rounded-full px-1 py-[5px] font-sans text-[12px] font-semibold leading-none whitespace-nowrap transition-colors sm:w-[42px] sm:p-[6px] sm:text-[14px] ${
              active
                ? "bg-[var(--sds-color-background-brand-default)] text-[var(--sds-color-text-brand-on-brand)]"
                : "text-[var(--sds-color-text-default-secondary)] hover:text-[var(--sds-color-text-default-default)]"
            }`}
          >
            {LOCALE_LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}
