import { AppShell } from "@/components/AppShell";
import { CategoryGridClient } from "@/components/CategoryGridClient";
import { TagHeaderClient } from "@/components/PageHeaderClient";
import {
  getAllTags,
  getStoriesByTag,
  getTagDisplayName,
  STORIES,
  toTagSlug,
} from "@/data/mockContent";

export function generateStaticParams() {
  return getAllTags().map((tag) => ({ slug: toTagSlug(tag) }));
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tagName = getTagDisplayName(slug);
  const taggedStories = getStoriesByTag(slug);
  const displayStories =
    taggedStories.length >= 12
      ? taggedStories
      : [
          ...taggedStories,
          ...STORIES.filter(
            (s) => !taggedStories.some((matched) => matched.id === s.id)
          ),
        ].slice(0, 12);

  return (
    <AppShell defaultCollapsed={false} topBarMode="default">
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-6 px-4 pb-16 pt-2 sm:px-6">
        <TagHeaderClient tagName={tagName} />
        <CategoryGridClient stories={displayStories} />
      </div>
    </AppShell>
  );
}
