"use client";

import Link from "next/link";
import { useState } from "react";
import { VideoCard } from "@/components/VideoCard";
import { VideoModal } from "@/components/VideoModal";
import type { VideoItem } from "@/data/mockContent";
import { useLanguage } from "@/i18n/LanguageContext";

interface HomeVideosSectionProps {
  videos: VideoItem[];
}

export function HomeVideosSection({ videos }: HomeVideosSectionProps) {
  const { t } = useLanguage();
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  return (
    <section className="flex flex-col gap-8 py-12">
      <div className="flex items-center gap-3">
        <img
          src="/assets/tv-red.svg"
          alt=""
          width={24}
          height={24}
          className="size-6 shrink-0"
        />
        <h2 className="flex items-center gap-1.5 font-sans text-[24px] font-normal leading-[1.2]">
          <span className="text-[var(--sds-color-text-default-default)]">
            {t.home.latest}
          </span>
          <span className="text-[var(--sds-color-text-danger-secondary)]">
            {t.home.videos}
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            onSelect={(v) => setSelectedVideo(v)}
          />
        ))}
      </div>

      <div className="flex justify-center py-6">
        <Link
          href="/videos"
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

      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </section>
  );
}
