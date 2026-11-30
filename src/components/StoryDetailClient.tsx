"use client";

import Link from "next/link";
import { StoryCard } from "@/components/StoryCard";
import {
  StoryListenButton,
  StoryShareButton,
} from "@/components/StoryDetailActions";
import {
  toCreatorSlug,
  toLocationSlug,
  toTagSlug,
  type StoryItem,
} from "@/data/mockContent";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedCategoryLabel } from "@/i18n/translations";

interface StoryDetailClientProps {
  story: StoryItem;
  relatedStories: StoryItem[];
}

export function StoryDetailClient({
  story,
  relatedStories,
}: StoryDetailClientProps) {
  const { locale, t } = useLanguage();
  const localizedCategory = getLocalizedCategoryLabel(
    story.categorySlug,
    locale
  );
  const readMinutes = story.readTime.replace(/\D+/g, "") || "5";

  const title = story.title[locale];
  const excerpt = story.excerpt[locale];
  const locationLabel = story.tags[0] ?? "Phnom Penh";

  return (
    <div className="flex flex-col items-center px-4 sm:px-6">
      {/* Article Container (728px) */}
      <article className="flex w-full max-w-[728px] flex-col">
        {/* Heading */}
        <div className="flex flex-col gap-3 py-6 sm:py-8">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/category/${story.categorySlug}`}
              className="inline-flex items-center gap-2 font-mono text-[16px] font-normal leading-[1.3] text-[var(--sds-color-text-brand-default)] hover:underline"
            >
              <img
                src="/assets/compass-active.svg"
                alt=""
                width={16}
                height={16}
                className="size-4 shrink-0"
              />
              <span>{localizedCategory}</span>
            </Link>
            <Link
              href={`/location/${toLocationSlug(locationLabel)}`}
              className="inline-flex items-center gap-2 font-sans text-[14px] font-normal leading-[1.4] text-[var(--sds-color-text-brand-default)] hover:underline"
            >
              <img
                src="/assets/map-pin.svg"
                alt=""
                width={16}
                height={16}
                className="size-4 shrink-0"
              />
              <span>{locationLabel}</span>
            </Link>
          </div>
          <h1 className="font-sans text-[30px] font-bold leading-[1.2] tracking-[-0.96px] text-[var(--sds-color-text-default-default)] sm:text-[40px] lg:text-[48px]">
            {title}
          </h1>
        </div>

        {/* Author Avatar Block */}
        <div className="flex items-center justify-between border-y border-[var(--sds-color-border-default-default)] py-3">
          <div className="flex items-center gap-3">
            <Link
              href={`/creator/${toCreatorSlug(story.author)}`}
              className="flex size-8 items-center justify-center rounded-full bg-[var(--sds-color-background-brand-secondary)] font-sans text-[16px] font-normal text-[var(--sds-color-text-brand-default)] transition-opacity hover:opacity-80"
            >
              {story.authorInitial}
            </Link>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px]">
              <Link
                href={`/creator/${toCreatorSlug(story.author)}`}
                className="font-sans font-semibold leading-[1.4] text-[var(--sds-color-text-default-default)] hover:text-[var(--sds-color-text-brand-secondary)] hover:underline"
              >
                {story.author}
              </Link>
              <div className="flex items-center gap-2 font-sans font-normal leading-[1.4] text-[var(--sds-color-text-default-secondary)]">
                <span>
                  {readMinutes} {t.story.minRead}
                </span>
                <span aria-hidden="true">·</span>
                <span>{story.date}</span>
              </div>
            </div>
          </div>
          <StoryListenButton />
        </div>

        {/* First Body Sections */}
        <div className="flex flex-col gap-8 py-6">
          {story.sections.map((section, idx) => (
            <div key={idx} className="flex flex-col gap-2">
              <h2 className="font-sans text-[20px] font-semibold leading-[1.2] tracking-[-0.4px] text-[var(--sds-color-text-default-default)]">
                {section.heading[locale]}
              </h2>
              <div className="flex flex-col gap-4 font-sans text-[16px] font-normal leading-[1.4] text-[var(--sds-color-text-default-default)]">
                {section.paragraphs[locale].map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Full-width Feature Media Block */}
        <div className="relative h-[220px] w-full overflow-hidden rounded-[8px] bg-[var(--sds-color-background-default-tertiary)] sm:h-[360px] md:h-[500px]">
          <img
            src={story.image}
            alt={title}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Second Body Sections */}
        <div className="flex flex-col gap-8 py-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-sans text-[20px] font-semibold leading-[1.2] tracking-[-0.4px] text-[var(--sds-color-text-default-default)]">
              {t.story.planningTitle}
            </h2>
            <div className="flex flex-col gap-4 font-sans text-[16px] font-normal leading-[1.4] text-[var(--sds-color-text-default-default)]">
              <p>{excerpt}</p>
              <p>{t.story.planningBody}</p>
            </div>
          </div>
        </div>

        {/* Tags Row */}
        <div className="flex flex-wrap items-center gap-4 py-8">
          {story.tags.map((tag) => (
            <Link
              key={tag}
              href={`/tag/${toTagSlug(tag)}`}
              className="rounded-[8px] bg-[var(--sds-color-background-default-secondary)] p-2 font-sans text-[16px] font-normal leading-none text-[var(--sds-color-text-default-default)] transition-colors hover:bg-[var(--sds-color-background-default-secondary-hover)]"
            >
              {tag}
            </Link>
          ))}
        </div>

        {/* Bottom Author Block */}
        <div className="flex items-center justify-between border-y border-[var(--sds-color-border-default-default)] py-4">
          <Link
            href={`/creator/${toCreatorSlug(story.author)}`}
            className="group flex items-center gap-3"
          >
            <div className="flex size-10 items-center justify-center rounded-full bg-[var(--sds-color-background-brand-secondary)] font-sans text-[16px] font-normal text-[var(--sds-color-text-brand-default)] transition-opacity group-hover:opacity-80">
              {story.authorInitial}
            </div>
            <span className="font-sans text-[14px] font-semibold leading-[1.4] text-[var(--sds-color-text-default-default)] group-hover:text-[var(--sds-color-text-brand-secondary)] group-hover:underline">
              {story.author}
            </span>
          </Link>
          <StoryShareButton />
        </div>
      </article>

      {/* Keep Exploring Section (1104px) */}
      <section className="flex w-full max-w-[1104px] flex-col py-6">
        <div className="py-6">
          <h2 className="flex flex-wrap items-center gap-2 font-sans text-[24px] font-normal leading-[1.2]">
            <span className="text-[var(--sds-color-text-default-default)]">
              {t.story.keepExploring}
            </span>
            <Link
              href={`/category/${story.categorySlug}`}
              className="text-[var(--sds-color-text-brand-secondary)] hover:underline"
            >
              {localizedCategory}
            </Link>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {relatedStories.map((rel) => (
            <StoryCard key={rel.id} story={rel} />
          ))}
        </div>

        <div className="flex justify-center py-12">
          <Link
            href={`/category/${story.categorySlug}`}
            className="flex min-w-[174px] items-center justify-center gap-2 rounded-full border border-[var(--sds-color-border-brand-default)] bg-[var(--sds-color-background-brand-default)] px-5 py-3 font-sans text-[16px] font-normal leading-none text-[var(--sds-color-text-brand-on-brand)] whitespace-nowrap transition-colors hover:bg-[var(--sds-color-background-brand-hover)]"
          >
            <span>{t.story.viewAll}</span>
            <img
              src="/assets/chevron-right.svg"
              alt=""
              width={16}
              height={16}
              className="size-4"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
