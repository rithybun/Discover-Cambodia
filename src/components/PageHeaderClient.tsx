"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedCategoryLabel } from "@/i18n/translations";

export function CategoryHeaderClient({ slug }: { slug: string }) {
  const { locale, t } = useLanguage();

  return (
    <div className="flex flex-col gap-2">
      <p className="font-sans text-[16px] italic font-normal leading-[1.4] text-[var(--sds-color-text-brand-default)]">
        {t.category.eyebrow}
      </p>
      <h1 className="font-sans text-[32px] font-bold leading-[1.2] tracking-[-0.96px] text-[var(--sds-color-text-default-default)] sm:text-[40px] lg:text-[48px]">
        {getLocalizedCategoryLabel(slug, locale)}
      </h1>
    </div>
  );
}

export function VideosHeaderClient() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-2">
      <p className="font-sans text-[16px] italic font-normal leading-[1.4] text-[var(--sds-color-text-brand-default)]">
        {t.videos.eyebrow}
      </p>
      <h1 className="font-sans text-[32px] font-bold leading-[1.2] tracking-[-0.96px] text-[var(--sds-color-text-default-default)] sm:text-[40px] lg:text-[48px]">
        {t.videos.title}
      </h1>
    </div>
  );
}

export function TagHeaderClient({ tagName }: { tagName: string }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-2">
      <p className="font-sans text-[16px] italic font-normal leading-[1.4] text-[var(--sds-color-text-brand-default)]">
        {t.category.eyebrow}
      </p>
      <h1 className="font-sans text-[32px] font-bold leading-[1.2] tracking-[-0.96px] text-[var(--sds-color-text-default-default)] sm:text-[40px] lg:text-[48px]">
        {tagName}
      </h1>
    </div>
  );
}

export function CreatorHeaderClient({ creatorName }: { creatorName: string }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-2">
      <p className="font-sans text-[16px] italic font-normal leading-[1.4] text-[var(--sds-color-text-brand-default)]">
        {t.category.eyebrow}
      </p>
      <h1 className="font-sans text-[32px] font-bold leading-[1.2] tracking-[-0.96px] text-[var(--sds-color-text-default-default)] sm:text-[40px] lg:text-[48px]">
        {creatorName}
      </h1>
    </div>
  );
}

export function LocationHeaderClient({
  locationName,
}: {
  locationName: string;
}) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-2">
      <p className="font-sans text-[16px] italic font-normal leading-[1.4] text-[var(--sds-color-text-brand-default)]">
        {t.category.eyebrow}
      </p>
      <h1 className="font-sans text-[32px] font-bold leading-[1.2] tracking-[-0.96px] text-[var(--sds-color-text-default-default)] sm:text-[40px] lg:text-[48px]">
        {locationName}
      </h1>
    </div>
  );
}
