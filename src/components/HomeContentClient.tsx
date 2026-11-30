"use client";

import Link from "next/link";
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
  mainHero: HeroCard;
  sideHeroes: HeroCard[];
  latestStories: StoryItem[];
  latestVideos: VideoItem[];
}

export function HomeContentClient({
  mainHero,
  sideHeroes,
  latestStories,
  latestVideos,
}: HomeContentClientProps) {
  const { locale, t } = useLanguage();

  return (
    <div className="mx-auto flex w-full max-w-[1152px] flex-col px-4 pb-12 sm:px-6">
      {/* Hero Header + Bento Grid */}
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

        <div className="grid grid-cols-1 gap-2 lg:h-[500px] lg:grid-cols-[1fr_352px]">
          {/* Primary Hero Card */}
          <Link
            href={`/story/${mainHero.slug}`}
            className="group relative flex h-[240px] flex-col justify-end overflow-hidden rounded-[16px] sm:h-[320px] lg:h-full"
          >
            <img
              src={mainHero.image}
              alt={mainHero.title[locale]}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="relative flex h-full w-full flex-col justify-end bg-gradient-to-b from-[var(--sds-color-background-utilities-overlay)] from-50% to-[var(--sds-color-background-utilities-blanket)] p-4 sm:p-6">
              <div className="flex flex-col gap-2 sm:gap-3">
                <p className="font-mono text-[14px] font-normal leading-[1.3] text-[var(--sds-color-text-brand-tertiary)] sm:text-[16px]">
                  {getLocalizedCategoryLabel(mainHero.category, locale)}
                </p>
                <h2 className="font-sans text-[18px] font-semibold leading-[1.2] tracking-[-0.4px] text-[var(--sds-color-text-brand-on-brand)] sm:text-[20px]">
                  {mainHero.title[locale]}
                </h2>
              </div>
            </div>
          </Link>

          {/* Secondary Stacked Hero Cards */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:h-full lg:flex-col">
            {sideHeroes.map((hero) => (
              <Link
                key={hero.slug}
                href={`/story/${hero.slug}`}
                className="group relative flex min-h-[190px] flex-1 flex-col justify-end overflow-hidden rounded-[16px] sm:min-h-[220px] lg:min-h-[246px]"
              >
                <img
                  src={hero.image}
                  alt={hero.title[locale]}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="relative flex h-full w-full flex-col justify-end bg-gradient-to-b from-[var(--sds-color-background-utilities-overlay)] from-50% to-[var(--sds-color-background-utilities-blanket)] p-4 sm:p-6">
                  <div className="flex flex-col gap-2 sm:gap-3">
                    <p className="font-mono text-[14px] font-normal leading-[1.3] text-[var(--sds-color-text-brand-tertiary)] sm:text-[16px]">
                      {getLocalizedCategoryLabel(hero.category, locale)}
                    </p>
                    <h2 className="font-sans text-[18px] font-semibold leading-[1.2] tracking-[-0.4px] text-[var(--sds-color-text-brand-on-brand)] sm:text-[20px]">
                      {hero.title[locale]}
                    </h2>
                  </div>
                </div>
              </Link>
            ))}
          </div>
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
