import { AppShell } from "@/components/AppShell";
import { CategoryGridClient } from "@/components/CategoryGridClient";
import { LocationHeaderClient } from "@/components/PageHeaderClient";
import {
  getAllLocations,
  getLocationDisplayName,
  getStoriesByLocation,
  STORIES,
  toLocationSlug,
} from "@/data/mockContent";

export function generateStaticParams() {
  return getAllLocations().map((loc) => ({ slug: toLocationSlug(loc) }));
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locationName = getLocationDisplayName(slug);
  const locationStories = getStoriesByLocation(slug);
  const displayStories =
    locationStories.length >= 12
      ? locationStories
      : [
          ...locationStories,
          ...STORIES.filter(
            (s) => !locationStories.some((matched) => matched.id === s.id)
          ),
        ].slice(0, 12);

  return (
    <AppShell defaultCollapsed={false} topBarMode="default">
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-6 px-4 pb-16 pt-2 sm:px-6">
        <LocationHeaderClient locationName={locationName} />
        <CategoryGridClient stories={displayStories} />
      </div>
    </AppShell>
  );
}
