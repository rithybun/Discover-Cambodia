import { AppShell } from "@/components/AppShell";
import { StoryDetailClient } from "@/components/StoryDetailClient";
import { getStoryBySlug, STORIES } from "@/data/mockContent";

export function generateStaticParams() {
  return STORIES.map((s) => ({ slug: s.slug }));
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  const relatedStories = STORIES.filter((s) => s.slug !== story.slug).slice(
    0,
    6
  );

  return (
    <AppShell defaultCollapsed={true} topBarMode="detail" backHref="/">
      <StoryDetailClient story={story} relatedStories={relatedStories} />
    </AppShell>
  );
}
