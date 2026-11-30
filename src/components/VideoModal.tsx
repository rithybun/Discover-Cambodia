"use client";

import Link from "next/link";
import { toCreatorSlug, type VideoItem } from "@/data/mockContent";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedCategoryLabel } from "@/i18n/translations";

interface VideoModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const { locale, t } = useLanguage();
  if (!video) return null;
  const title = video.title[locale];
  const description = video.description[locale];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.65)] p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[760px] overflow-hidden rounded-[16px] border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video w-full bg-[#1e1e1e]">
          <img
            src={video.thumbnail}
            alt={title}
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[rgba(0,0,0,0.35)] p-6 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-[var(--sds-color-background-brand-default)] text-[var(--sds-color-text-brand-on-brand)] shadow-lg">
              <img
                src="/assets/play.svg"
                alt="Play"
                width={24}
                height={24}
                className="size-6 invert"
              />
            </div>
            <span className="rounded-full bg-[rgba(0,0,0,0.6)] px-3 py-1 font-mono text-[13px] text-[#f3f3f3]">
              {video.duration} • {t.videos.previewPlayer}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-3 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[14px] text-[var(--sds-color-text-brand-default)]">
                {getLocalizedCategoryLabel(video.category, locale)}
              </p>
              <h2
                id="video-modal-title"
                className="mt-1 font-sans text-[20px] font-semibold leading-[1.2] tracking-[-0.4px] text-[var(--sds-color-text-default-default)]"
              >
                {title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-secondary)] px-4 py-2 text-[14px] text-[var(--sds-color-text-default-default)] hover:bg-[var(--sds-color-background-default-secondary-hover)]"
            >
              {t.videos.close}
            </button>
          </div>
          <p className="font-sans text-[15px] leading-[1.5] text-[var(--sds-color-text-default-secondary)]">
            {description}
          </p>
          <p className="font-sans text-[14px] text-[var(--sds-color-text-default-tertiary)]">
            {t.videos.directedBy}{" "}
            <Link
              href={`/creator/${toCreatorSlug(video.creator)}`}
              onClick={onClose}
              className="font-semibold text-[var(--sds-color-text-brand-secondary)] hover:underline"
            >
              {video.creator}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
