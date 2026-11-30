"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import {
  MediaUploadDropzone,
  type UploadedMediaItem,
} from "@/components/MediaUploadDropzone";
import { SubmissionDialog } from "@/components/SubmissionDialog";
import { useLanguage } from "@/i18n/LanguageContext";

export default function NewStoryPage() {
  const { t } = useLanguage();
  const [mediaItems, setMediaItems] = useState<UploadedMediaItem[]>([]);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [experience, setExperience] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim() || !name.trim()) {
      setError(t.newStory.errRequired);
      return;
    }
    if (!agreed) {
      setError(t.newStory.errConsent);
      return;
    }
    setError(null);
    setDialogOpen(true);
  };

  const handleReset = () => {
    setMediaItems([]);
    setTitle("");
    setLocation("");
    setExperience("");
    setName("");
    setPhone("");
    setAgreed(true);
    setError(null);
    setDialogOpen(false);
  };

  return (
    <AppShell
      defaultCollapsed={true}
      topBarMode="form"
      backHref="/"
      backgroundClassName="bg-[var(--sds-color-background-default-secondary)]"
    >
      <div className="flex flex-1 justify-center px-4 pb-16">
        <div className="flex w-full max-w-[728px] flex-col gap-2">
          {/* Page Header */}
          <div className="flex flex-col gap-3 pb-4 pt-6 sm:pt-8">
            <p className="font-mono text-[15px] font-normal leading-[1.3] text-[var(--sds-color-text-brand-default)] sm:text-[16px]">
              {t.newStory.eyebrow}
            </p>
            <h1 className="font-sans text-[30px] font-bold leading-[1.2] tracking-[-0.96px] text-[var(--sds-color-text-default-default)] sm:text-[40px] lg:text-[48px]">
              {t.newStory.title}
            </h1>
          </div>

          {/* Form Card */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col overflow-hidden rounded-[16px] border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)]"
          >
            {/* Top White Section */}
            <div className="flex flex-col gap-6 bg-[var(--sds-color-background-default-default)] p-4 sm:gap-8 sm:p-8">
              {/* Photos & Video Upload */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <h2 className="font-sans text-[20px] font-semibold leading-[1.2] tracking-[-0.4px] text-[var(--sds-color-text-default-default)]">
                    {t.newStory.photosTitle}
                  </h2>
                  <p className="font-sans text-[14px] font-normal leading-[1.4] text-[var(--sds-color-text-default-secondary)]">
                    {t.newStory.photosSubtitle}
                  </p>
                </div>

                <MediaUploadDropzone
                  items={mediaItems}
                  onChange={setMediaItems}
                />
              </div>

              {/* Text Fields */}
              <div className="flex flex-col gap-6">
                <label className="flex flex-col gap-2">
                  <span className="font-sans text-[16px] font-normal leading-[1.4] text-[var(--sds-color-text-default-default)]">
                    {t.newStory.placeLabel}
                  </span>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={t.newStory.placePlaceholder}
                    className="w-full rounded-[8px] border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)] px-4 py-3 font-sans text-[16px] leading-none text-[var(--sds-color-text-default-default)] placeholder-[var(--sds-color-text-default-tertiary)] focus:border-[var(--sds-color-border-brand-default)] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-sans text-[16px] font-normal leading-[1.4] text-[var(--sds-color-text-default-default)]">
                    {t.newStory.locationLabel}
                  </span>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t.newStory.locationPlaceholder}
                    className="w-full rounded-[8px] border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)] px-4 py-3 font-sans text-[16px] leading-none text-[var(--sds-color-text-default-default)] placeholder-[var(--sds-color-text-default-tertiary)] focus:border-[var(--sds-color-border-brand-default)] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-sans text-[16px] font-normal leading-[1.4] text-[var(--sds-color-text-default-default)]">
                    {t.newStory.experienceLabel}
                  </span>
                  <textarea
                    rows={3}
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder={t.newStory.experiencePlaceholder}
                    className="min-h-[80px] w-full rounded-[8px] border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)] px-4 py-3 font-sans text-[16px] leading-[1.4] text-[var(--sds-color-text-default-default)] placeholder-[var(--sds-color-text-default-tertiary)] focus:border-[var(--sds-color-border-brand-default)] focus:outline-none"
                  />
                </label>
              </div>
            </div>

            {/* Middle Secondary Section */}
            <div className="flex flex-col gap-6 border-y border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-secondary)] p-4 sm:p-8">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <h2 className="font-sans text-[20px] font-semibold leading-[1.2] tracking-[-0.4px] text-[var(--sds-color-text-default-default)]">
                    {t.newStory.detailsTitle}
                  </h2>
                  <p className="font-sans text-[14px] font-normal leading-[1.4] text-[var(--sds-color-text-default-secondary)]">
                    {t.newStory.detailsSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="font-sans text-[16px] font-normal leading-[1.4] text-[var(--sds-color-text-default-default)]">
                      {t.newStory.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.newStory.namePlaceholder}
                      className="w-full rounded-[8px] border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)] px-4 py-3 font-sans text-[16px] leading-none text-[var(--sds-color-text-default-default)] placeholder-[var(--sds-color-text-default-tertiary)] focus:border-[var(--sds-color-border-brand-default)] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-sans text-[16px] font-normal leading-[1.4] text-[var(--sds-color-text-default-default)]">
                      {t.newStory.phoneLabel}
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.newStory.phonePlaceholder}
                      className="w-full rounded-[8px] border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)] px-4 py-3 font-sans text-[16px] leading-none text-[var(--sds-color-text-default-default)] placeholder-[var(--sds-color-text-default-tertiary)] focus:border-[var(--sds-color-border-brand-default)] focus:outline-none"
                    />
                  </label>
                </div>
              </div>

              <hr className="border-t border-[var(--sds-color-border-default-default)]" />

              <label className="flex cursor-pointer items-center gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={agreed}
                  onClick={() => setAgreed((prev) => !prev)}
                  className={`flex size-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                    agreed
                      ? "border-[var(--sds-color-border-brand-default)] bg-[var(--sds-color-background-brand-default)]"
                      : "border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)]"
                  }`}
                >
                  {agreed && (
                    <img
                      src="/assets/check.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="size-4"
                    />
                  )}
                </button>
                <span className="font-sans text-[16px] font-normal leading-[1.4] text-[var(--sds-color-text-default-default)]">
                  {t.newStory.consent}
                </span>
              </label>

              {error && (
                <p className="font-sans text-[14px] font-medium text-[var(--sds-color-text-danger-secondary)]">
                  {error}
                </p>
              )}
            </div>

            {/* Footer Action Bar */}
            <div className="flex items-center justify-end bg-[var(--sds-color-background-default-default)] px-4 py-5 sm:px-8 sm:py-6">
              <div className="flex w-full max-w-[329px] items-center gap-4">
                <Link
                  href="/"
                  className="flex flex-1 items-center justify-center rounded-full p-3 font-sans text-[16px] font-normal leading-none text-[var(--sds-color-text-neutral-default)] transition-colors hover:bg-[var(--sds-color-background-default-secondary)]"
                >
                  {t.newStory.cancel}
                </Link>
                <button
                  type="submit"
                  className="flex flex-1 cursor-pointer items-center justify-center rounded-full border border-[var(--sds-color-border-brand-default)] bg-[var(--sds-color-background-brand-default)] p-3 font-sans text-[16px] font-normal leading-none text-[var(--sds-color-text-brand-on-brand)] transition-colors hover:bg-[var(--sds-color-background-brand-hover)]"
                >
                  {t.newStory.submitStory}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <SubmissionDialog open={dialogOpen} onShareAnother={handleReset} />
    </AppShell>
  );
}
