import { AppShell } from "@/components/AppShell";
import { CategoryGridClient } from "@/components/CategoryGridClient";
import { CreatorHeaderClient } from "@/components/PageHeaderClient";
import {
  getAllCreators,
  getCreatorDisplayName,
  getStoriesByCreator,
  STORIES,
  toCreatorSlug,
} from "@/data/mockContent";

export function generateStaticParams() {
  return getAllCreators().map((name) => ({ slug: toCreatorSlug(name) }));
}

export default async function CreatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const creatorName = getCreatorDisplayName(slug);
  const creatorStories = getStoriesByCreator(slug);
  const displayStories =
    creatorStories.length >= 12
      ? creatorStories
      : [
          ...creatorStories,
          ...STORIES.filter(
            (s) => !creatorStories.some((matched) => matched.id === s.id)
          ),
        ].slice(0, 12);

  return (
    <AppShell defaultCollapsed={false} topBarMode="default">
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-6 px-4 pb-16 pt-2 sm:px-6">
        <CreatorHeaderClient creatorName={creatorName} />
        <CategoryGridClient stories={displayStories} />
      </div>
    </AppShell>
  );
}
