"use client";

import Link from "next/link";
import type { StoryItem } from "@/data/mockContent";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedCategoryLabel } from "@/i18n/translations";

interface StoryCardProps {
  story: StoryItem;
}

export function StoryCard({ story }: StoryCardProps) {
  const { locale } = useLanguage();
  const title = story.title[locale];

  return (
    <Link
      href={`/story/${story.slug}`}
      className="group flex w-full flex-col items-start gap-[var(--sds-size-space-400)] transition-transform duration-150 hover:-translate-y-0.5"
    >
      <div className="relative h-[200px] w-full overflow-hidden rounded-[var(--sds-size-radius-400)] bg-[var(--sds-color-background-default-secondary)] sm:h-[250px]">
        <img
          src={story.image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex w-full flex-col items-start gap-[var(--sds-size-space-400)]">
        <div className="flex w-full flex-col items-start gap-[var(--sds-size-space-300)]">
          <p className="font-mono text-[length:var(--sds-typography-code-size-base)] font-normal leading-[1.3] text-[var(--sds-color-text-brand-default)]">
            {getLocalizedCategoryLabel(story.categorySlug, locale)}
          </p>
          <h3 className="font-sans text-[length:var(--sds-typography-heading-size-base)] font-semibold leading-[1.2] tracking-[-0.4px] text-[var(--sds-color-text-default-default)] line-clamp-2 transition-colors group-hover:text-[var(--sds-color-text-brand-secondary)]">
            {title}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-[var(--sds-size-space-200)] font-sans text-[14px] font-normal leading-[1.4] text-[var(--sds-color-text-default-tertiary)] sm:text-[length:var(--sds-typography-body-size-medium)]">
          <span>{story.author}</span>
          <span aria-hidden="true">•</span>
          <span>{story.date}</span>
        </div>
      </div>
    </Link>
  );
}
