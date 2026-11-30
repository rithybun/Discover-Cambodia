"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

const MAX_TOTAL_BYTES = 50 * 1024 * 1024; // 50 MB

export interface UploadedMediaItem {
  id: string;
  name: string;
  sizeBytes: number;
  kind: "image" | "video";
  previewUrl: string;
}

interface UploadingItem {
  id: string;
  name: string;
  sizeBytes: number;
  progress: number;
  kind: "image" | "video";
  previewUrl: string;
}

interface MediaUploadDropzoneProps {
  items: UploadedMediaItem[];
  onChange: (items: UploadedMediaItem[]) => void;
}

function formatMB(bytes: number): string {
  return (bytes / (1024 * 1024)).toFixed(1);
}

export function MediaUploadDropzone({
  items,
  onChange,
}: MediaUploadDropzoneProps) {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceModeRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState<UploadingItem[]>([]);
  const [errorFile, setErrorFile] = useState<{
    name: string;
    sizeBytes: number;
  } | null>(null);

  const totalBytes = items.reduce((sum, item) => sum + item.sizeBytes, 0);

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      items.forEach((item) => {
        if (item.previewUrl.startsWith("blob:")) {
          URL.revokeObjectURL(item.previewUrl);
        }
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const processFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const files = Array.from(fileList);
    const isReplacing = replaceModeRef.current;
    replaceModeRef.current = false;

    const baseBytes = isReplacing ? 0 : totalBytes;
    const incomingBytes = files.reduce((sum, f) => sum + f.size, 0);

    // State (5): Terracotta error if single file or total exceeds 50 MB
    const oversizedFile = files.find((f) => f.size > MAX_TOTAL_BYTES);
    if (oversizedFile) {
      setErrorFile({ name: oversizedFile.name, sizeBytes: oversizedFile.size });
      return;
    }
    if (baseBytes + incomingBytes > MAX_TOTAL_BYTES) {
      setErrorFile({
        name: files[0].name,
        sizeBytes: baseBytes + incomingBytes,
      });
      return;
    }

    setErrorFile(null);

    // State (3): Create uploading items with jade progress bars
    const newUploads: UploadingItem[] = files.map((file, idx) => ({
      id: `${Date.now()}-${idx}-${file.name}`,
      name: file.name,
      sizeBytes: file.size,
      progress: 18,
      kind: file.type.startsWith("video/") ? "video" : "image",
      previewUrl: URL.createObjectURL(file),
    }));

    setUploading(newUploads);

    // Simulate smooth upload progress, then move to uploaded grid
    let step = 1;
    const timer = window.setInterval(() => {
      step += 1;
      if (step < 5) {
        const nextPct = Math.min(95, step * 24);
        setUploading((prev) =>
          prev.map((u) => ({ ...u, progress: nextPct }))
        );
      } else {
        window.clearInterval(timer);
        setUploading([]);
        const completed: UploadedMediaItem[] = newUploads.map((u) => ({
          id: u.id,
          name: u.name,
          sizeBytes: u.sizeBytes,
          kind: u.kind,
          previewUrl: u.previewUrl,
        }));
        onChange(isReplacing ? completed : [...items, ...completed]);
      }
    }, 180);
  };

  const handleRemove = (id: string) => {
    const target = items.find((i) => i.id === id);
    if (target?.previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(target.previewUrl);
    }
    onChange(items.filter((i) => i.id !== id));
  };

  const handleSetCover = (id: string) => {
    const idx = items.findIndex((i) => i.id === id);
    if (idx <= 0) return;
    const next = [...items];
    const [chosen] = next.splice(idx, 1);
    next.unshift(chosen);
    onChange(next);
  };

  const openPicker = (replace = false) => {
    replaceModeRef.current = replace;
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,video/mp4"
        className="hidden"
        onChange={(e) => processFiles(e.target.files)}
      />

      {/* State (5): Terracotta Error Alert Card */}
      {errorFile && (
        <div
          role="alert"
          className="flex flex-col justify-between gap-4 rounded-2xl border border-[#c2410c] bg-[#fff5f2] p-4 dark:border-[#e06d53] dark:bg-[#3a1a14] sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#c2410c] text-white">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="font-sans text-[15px] font-semibold text-[#9a3412] dark:text-[#fed7aa]">
                {t.newStory.errorExceedsTitle}
              </p>
              <p className="font-sans text-[13px] text-[#c2410c] dark:text-[#fdba74]">
                {errorFile.name} ({formatMB(errorFile.sizeBytes)} MB) —{" "}
                {t.newStory.errorExceedsBody}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => openPicker(true)}
              className="cursor-pointer rounded-full bg-[#c2410c] px-4 py-2 font-sans text-[13px] font-semibold leading-none text-white transition-colors hover:bg-[#9a3412]"
            >
              {t.newStory.replaceFile}
            </button>
            <button
              type="button"
              onClick={() => setErrorFile(null)}
              className="cursor-pointer rounded-full border border-[#e06d53]/40 px-3 py-2 font-sans text-[13px] font-normal leading-none text-[#9a3412] transition-colors hover:bg-[#fee2e2]/60 dark:text-[#fed7aa] dark:hover:bg-white/10"
            >
              {t.newStory.dismiss}
            </button>
          </div>
        </div>
      )}

      {/* States (1), (2), (3), (4) */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          processFiles(e.dataTransfer.files);
        }}
        className={`rounded-2xl border transition-all duration-150 ${
          isDragging
            ? "border-2 border-dashed border-[#00786f] bg-[#f0fdfa] shadow-[0_0_0_4px_rgba(0,120,111,0.1)] dark:bg-[#0b3b36]"
            : items.length > 0 && uploading.length === 0
              ? "border-solid border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)] p-4 sm:p-5"
              : "border-dashed border-[#005f5a] bg-[var(--sds-color-background-default-default)] px-6 py-10 sm:py-12"
        }`}
      >
        {/* State (3): Uploading state with file cards & jade progress bars */}
        {uploading.length > 0 ? (
          <div className="flex flex-col gap-3">
            <p className="font-sans text-[14px] font-semibold text-[#005f5a] dark:text-[#5eead4]">
              {t.newStory.uploadingTitle}
            </p>
            {uploading.map((file) => (
              <div
                key={file.id}
                className="flex flex-col gap-2 rounded-2xl border border-[#cbfbf1] bg-[#f0fdfa] p-4 dark:border-[#134e4a] dark:bg-[#134e4a]/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#cbfbf1] font-mono text-[11px] font-semibold uppercase text-[#005f5a] dark:bg-[#005f5a] dark:text-[#f0fdfa]">
                      {file.kind === "video" ? "MP4" : "IMG"}
                    </span>
                    <span className="truncate font-sans text-[14px] font-semibold text-[var(--sds-color-text-default-default)]">
                      {file.name}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[12px] text-[var(--sds-color-text-brand-default)]">
                    {formatMB(file.sizeBytes)} MB • {file.progress}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#cbfbf1] dark:bg-[#0b4f4a]">
                  <div
                    className="h-full rounded-full bg-[#005f5a] transition-[width] duration-150 dark:bg-[#2dd4bf]"
                    style={{ width: `${file.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : items.length > 0 && !isDragging ? (
          /* State (4): Uploaded 4-column thumbnail grid */
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {items.map((item, idx) => {
                const isCover = idx === 0;
                return (
                  <div
                    key={item.id}
                    className="group relative aspect-square overflow-hidden rounded-2xl border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-secondary)]"
                  >
                    {item.kind === "video" ? (
                      <>
                        <video
                          src={item.previewUrl}
                          muted
                          playsInline
                          className="h-full w-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30">
                          <img
                            src="/assets/play-circle.svg"
                            alt="Video"
                            width={32}
                            height={32}
                            className="size-8"
                          />
                        </div>
                      </>
                    ) : (
                      <img
                        src={item.previewUrl}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    )}

                    {/* Cover Badge or Set Cover action */}
                    {isCover ? (
                      <span className="absolute left-2 top-2 rounded-full bg-[#005f5a] px-2.5 py-1 font-sans text-[11px] font-semibold leading-none text-[#f0fdfa] shadow-sm">
                        {t.newStory.coverBadge}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSetCover(item.id)}
                        className="absolute left-2 top-2 cursor-pointer rounded-full bg-black/60 px-2.5 py-1 font-sans text-[11px] font-medium leading-none text-white opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        {t.newStory.setCover}
                      </button>
                    )}

                    {/* Remove Button */}
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => handleRemove(item.id)}
                      className="absolute right-2 top-2 flex size-6 cursor-pointer items-center justify-center rounded-full bg-black/65 text-[13px] leading-none text-white transition-colors hover:bg-[#c2410c]"
                    >
                      ×
                    </button>
                  </div>
                );
              })}

              {/* + Add More Tile */}
              <button
                type="button"
                onClick={() => openPicker(false)}
                className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#005f5a] bg-[#f0fdfa]/60 p-3 text-[#005f5a] transition-colors hover:bg-[#cbfbf1]/60 dark:border-[#2dd4bf] dark:bg-[#134e4a]/30 dark:text-[#5eead4] dark:hover:bg-[#134e4a]/60"
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-[#cbfbf1] text-[18px] font-semibold leading-none text-[#005f5a] dark:bg-[#005f5a] dark:text-[#f0fdfa]">
                  +
                </span>
                <span className="font-sans text-[13px] font-semibold leading-none">
                  {t.newStory.addMore}
                </span>
              </button>
            </div>

            {/* Storage Counter */}
            <div className="flex items-center justify-between border-t border-[var(--sds-color-border-default-default)] pt-3">
              <span className="font-mono text-[12px] text-[var(--sds-color-text-default-secondary)]">
                {items.length} {items.length === 1 ? "file" : "files"}
              </span>
              <span className="font-mono text-[12px] font-semibold text-[#005f5a] dark:text-[#5eead4]">
                {formatMB(totalBytes)} MB / {t.newStory.limitLabel}
              </span>
            </div>
          </div>
        ) : (
          /* States (1) Idle & (2) Drag-Over Active Jade Tint */
          <div className="flex flex-col items-center justify-center text-center">
            <div className="relative h-[150px] w-[200px]">
              <img
                src="/assets/upload-illustration.png"
                alt={t.newStory.photosTitle}
                className={`h-full w-full object-contain transition-transform duration-150 ${
                  isDragging ? "scale-105" : ""
                }`}
              />
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-col gap-1 leading-[1.4]">
                <p
                  className={`font-sans text-[16px] font-semibold ${
                    isDragging
                      ? "text-[#005f5a] dark:text-[#5eead4]"
                      : "text-[var(--sds-color-text-default-default)]"
                  }`}
                >
                  {isDragging ? t.newStory.dropActiveTitle : t.newStory.dropTitle}
                </p>
                <p className="font-sans text-[14px] font-normal text-[var(--sds-color-text-default-secondary)]">
                  {t.newStory.dropSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openPicker(false)}
                className="min-w-[146px] cursor-pointer rounded-full border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-secondary)] px-4 py-2 font-sans text-[16px] font-normal leading-none text-[var(--sds-color-text-default-default)] transition-colors hover:bg-[var(--sds-color-background-default-secondary-hover)]"
              >
                {t.newStory.browseFiles}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
