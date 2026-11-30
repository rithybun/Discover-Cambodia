"use client";

import Link from "next/link";
import { useState } from "react";
import { HomeVideosSection } from "@/components/HomeVideosSection";
import { StoryCard } from "@/components/StoryCard";
import type { LocalizedText, StoryItem, VideoItem } from "@/data/mockContent";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedCategoryLabel } from "@/i18n/translations";

interface HeroCard {
  slug: string;
  category: string;
  title: LocalizedText;
  image: string;
}

interface HomeContentClientProps {
  heroSlides: HeroCard[];
  latestStories: StoryItem[];
  latestVideos: VideoItem[];
}

export function HomeContentClient({
  heroSlides,
  latestStories,
  latestVideos,
}: HomeContentClientProps) {
  const { locale, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const totalSlides = heroSlides.length;
  const activeHero = heroSlides[activeIndex] ?? heroSlides[0];

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <div className="mx-auto flex w-full max-w-[1152px] flex-col px-4 pb-12 sm:px-6">
      {/* Hero Header + Featured Article Carousel */}
      <section className="flex flex-col gap-5 pt-2 sm:gap-6">
        <div className="flex flex-col gap-2">
          <p className="font-sans text-[15px] italic font-normal leading-[1.4] text-[var(--sds-color-text-brand-default)] sm:text-[16px]">
            {t.home.welcome}
          </p>
          <h1 className="flex flex-wrap items-baseline gap-2 font-sans text-[32px] font-bold leading-[1.2] tracking-[-0.96px] sm:text-[40px] lg:text-[48px]">
            <span className="text-[var(--sds-color-text-default-default)]">
              {t.home.discover}
            </span>
            <span className="text-[var(--sds-color-text-brand-secondary)]">
              {t.home.cambodia}
            </span>
          </h1>
        </div>

        {/* Featured Article Card (581px desktop) */}
        <div className="group relative flex h-[340px] w-full flex-col justify-end overflow-hidden rounded-[16px] sm:h-[460px] lg:h-[581px]">
          <Link
            href={`/story/${activeHero.slug}`}
            className="absolute inset-0 z-0"
          >
            <img
              src={activeHero.image}
              alt={activeHero.title[locale]}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Bottom Gradient + Backdrop Blur Overlay */}
          <Link
            href={`/story/${activeHero.slug}`}
            className="relative z-10 flex w-full flex-col items-start gap-4 bg-gradient-to-b from-transparent to-[var(--sds-color-background-utilities-blanket)] pb-6 pl-4 pr-28 pt-10 backdrop-blur-[2px] sm:gap-6 sm:pb-8 sm:pl-6 sm:pr-32 sm:pt-12"
          >
            <span className="inline-flex items-center justify-center rounded-full bg-[var(--sds-color-background-utilities-scrim)] p-2 font-sans text-[14px] font-normal leading-none text-[var(--sds-color-text-brand-secondary)] sm:text-[16px]">
              {getLocalizedCategoryLabel(activeHero.category, locale)}
            </span>
            <h2 className="max-w-[600px] font-sans text-[18px] font-semibold leading-[1.2] tracking-[-0.4px] text-[var(--sds-color-text-brand-on-brand)] drop-shadow-[0_4px_4px_rgba(12,12,13,0.15)] sm:text-[length:var(--sds-typography-heading-size-base)]">
              {activeHero.title[locale]}
            </h2>
          </Link>

          {/* Prev / Next Carousel Controls */}
          {totalSlides > 1 && (
            <div className="absolute bottom-0 right-0 z-20 flex items-center gap-3 p-4 sm:p-6">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous featured story"
                className="flex cursor-pointer items-center justify-center rounded-[32px] bg-[var(--sds-color-background-utilities-scrim)] p-2.5 transition-transform hover:scale-105 sm:p-3"
              >
                <img
                  src="/assets/chevron-left.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="sds-icon-adaptive size-4"
                />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next featured story"
                className="flex cursor-pointer items-center justify-center rounded-[32px] bg-[var(--sds-color-background-utilities-scrim)] p-2.5 transition-transform hover:scale-105 sm:p-3"
              >
                <img
                  src="/assets/chevron-right-dark.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="sds-icon-adaptive size-4"
                />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Latest Stories */}
      <section className="flex flex-col gap-6 py-8 sm:gap-8 sm:py-12">
        <div className="flex items-center gap-3">
          <img
            src="/assets/zap.svg"
            alt=""
            width={24}
            height={24}
            className="size-6 shrink-0"
          />
          <h2 className="flex items-center gap-1.5 font-sans text-[24px] font-normal leading-[1.2]">
            <span className="text-[var(--sds-color-text-default-default)]">
              {t.home.latest}
            </span>
            <span className="text-[var(--sds-color-text-brand-secondary)]">
              {t.home.stories}
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {latestStories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>

        <div className="flex justify-center pt-6 pb-2">
          <Link
            href="/category/food-and-drink"
            className="flex min-w-[174px] items-center justify-center gap-2 rounded-full border border-[var(--sds-color-border-brand-default)] bg-[var(--sds-color-background-brand-default)] px-5 py-3 font-sans text-[16px] font-normal leading-none text-[var(--sds-color-text-brand-on-brand)] whitespace-nowrap transition-colors hover:bg-[var(--sds-color-background-brand-hover)]"
          >
            <span>{t.home.viewAll}</span>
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

      {/* Latest Videos */}
      <HomeVideosSection videos={latestVideos} />
    </div>
  );
}
