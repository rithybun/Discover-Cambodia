import { AppShell } from "@/components/AppShell";
import { CategoryGridClient } from "@/components/CategoryGridClient";
import { CategoryHeaderClient } from "@/components/PageHeaderClient";
import {
  CATEGORIES,
  getStoriesByCategory,
  STORIES,
} from "@/data/mockContent";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categoryStories = getStoriesByCategory(slug);
  const displayStories =
    categoryStories.length >= 12
      ? categoryStories
      : [
          ...categoryStories,
          ...STORIES.filter((s) => s.categorySlug !== slug),
        ].slice(0, 12);

  return (
    <AppShell defaultCollapsed={false} topBarMode="default">
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-6 px-4 pb-16 pt-2 sm:px-6">
        <CategoryHeaderClient slug={slug} />
        <CategoryGridClient stories={displayStories} />
      </div>
    </AppShell>
  );
}
