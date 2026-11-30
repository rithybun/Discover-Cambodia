"use client";

import { useState } from "react";
import { VideoCard } from "@/components/VideoCard";
import { VideoModal } from "@/components/VideoModal";
import type { VideoItem } from "@/data/mockContent";
import { useLanguage } from "@/i18n/LanguageContext";

interface VideosGridClientProps {
  videos: VideoItem[];
}

export function VideosGridClient({ videos }: VideosGridClientProps) {
  const { t } = useLanguage();
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleVideos = showAll ? videos : videos.slice(0, 12);

  return (
    <div className="flex flex-col items-center">
      <div className="grid w-full grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {visibleVideos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            onSelect={(v) => setSelectedVideo(v)}
          />
        ))}
      </div>

      <div className="flex justify-center py-12">
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="flex min-w-[174px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--sds-color-border-brand-default)] bg-[var(--sds-color-background-brand-default)] px-5 py-3 font-sans text-[16px] font-normal leading-none text-[var(--sds-color-text-brand-on-brand)] whitespace-nowrap transition-colors hover:bg-[var(--sds-color-background-brand-hover)]"
        >
          <span>{showAll ? t.videos.showLess : t.videos.viewAll}</span>
          <img
            src="/assets/chevron-right.svg"
            alt=""
            width={16}
            height={16}
            className="size-4"
          />
        </button>
      </div>

      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  );
}
