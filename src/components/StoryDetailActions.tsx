"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export function StoryListenButton() {
  const [playing, setPlaying] = useState(false);

  return (
    <button
      type="button"
      aria-label={playing ? "Pause audio narration" : "Listen to story"}
      onClick={() => setPlaying((prev) => !prev)}
      className={`flex cursor-pointer items-center justify-center rounded-[32px] border p-3 transition-colors ${
        playing
          ? "border-[var(--sds-color-border-brand-default)] bg-[var(--sds-color-background-brand-secondary)]"
          : "border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-secondary)] hover:bg-[var(--sds-color-background-default-secondary-hover)]"
      }`}
    >
      <img
        src="/assets/play.svg"
        alt=""
        width={16}
        height={16}
        className="sds-icon-adaptive size-4"
      />
    </button>
  );
}

export function StoryShareButton() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Ignore clipboard errors
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="flex min-w-[97px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-secondary)] px-3 py-2 font-sans text-[16px] font-normal leading-none text-[var(--sds-color-text-default-default)] whitespace-nowrap transition-colors hover:bg-[var(--sds-color-background-default-secondary-hover)]"
    >
      <img
        src="/assets/share-2.svg"
        alt=""
        width={16}
        height={16}
        className="sds-icon-adaptive size-4"
      />
      <span>{copied ? t.nav.copied : t.nav.share}</span>
    </button>
  );
}
