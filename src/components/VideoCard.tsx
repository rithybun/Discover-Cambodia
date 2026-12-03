"use client";

import type { VideoItem } from "@/data/mockContent";
import { useLanguage } from "@/i18n/LanguageContext";

interface VideoCardProps {
  video: VideoItem;
  onSelect?: (video: VideoItem) => void;
}

export function VideoCard({ video, onSelect }: VideoCardProps) {
  const { locale } = useLanguage();
  const title = video.title[locale];

  return (
    <button
      type="button"
      onClick={() => onSelect?.(video)}
      className="group relative flex h-[320px] w-full cursor-pointer items-end overflow-hidden rounded-[var(--sds-size-radius-200)] text-left sm:h-[380px] lg:h-[440px]"
    >
      <img
        src={video.thumbnail}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <div className="relative flex w-full flex-col items-start gap-4 bg-gradient-to-b from-transparent to-[var(--sds-color-background-utilities-blanket)] pb-6 pl-4 pr-8 pt-10 backdrop-blur-[2px] sm:gap-6 sm:pb-8 sm:pl-6 sm:pr-12 sm:pt-12">
        <div className="flex items-center gap-[var(--sds-size-space-300)]">
          <img
            src="/assets/play-circle.svg"
            alt=""
            width={24}
            height={24}
            className="size-6 shrink-0"
          />
          <span className="font-sans text-[length:var(--sds-typography-body-size-small)] font-semibold leading-none text-[var(--sds-color-text-neutral-on-neutral)] whitespace-nowrap">
            {video.duration}
          </span>
        </div>
        <h3 className="font-sans text-[length:var(--sds-typography-heading-size-base)] font-semibold leading-[1.2] tracking-[-0.4px] text-[var(--sds-color-text-brand-on-brand)] drop-shadow-[0_4px_4px_rgba(12,12,13,0.15)] line-clamp-3">
          {title}
        </h3>
      </div>
    </button>
  );
}
