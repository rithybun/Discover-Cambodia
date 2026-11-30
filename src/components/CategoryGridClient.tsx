"use client";

import { useState } from "react";
import { StoryCard } from "@/components/StoryCard";
import type { StoryItem } from "@/data/mockContent";
import { useLanguage } from "@/i18n/LanguageContext";

interface CategoryGridClientProps {
  stories: StoryItem[];
}

export function CategoryGridClient({ stories }: CategoryGridClientProps) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  const visibleStories = expanded ? stories : stories.slice(0, 12);
  const hasMore = stories.length > 6 && !expanded;

  return (
    <div className="flex flex-col items-center">
      <div className="grid w-full grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {visibleStories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>

      <div className="flex justify-center pt-12 pb-4">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex min-w-[174px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--sds-color-border-brand-default)] bg-[var(--sds-color-background-brand-default)] px-5 py-3 font-sans text-[16px] font-normal leading-none text-[var(--sds-color-text-brand-on-brand)] whitespace-nowrap transition-colors hover:bg-[var(--sds-color-background-brand-hover)]"
        >
          <span>{hasMore ? t.category.seeMore : t.category.showLess}</span>
          <img
            src="/assets/chevron-down.svg"
            alt=""
            width={16}
            height={16}
            className={`size-4 transition-transform ${
              !hasMore ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    </div>
  );
}
