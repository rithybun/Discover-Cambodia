import { AppShell } from "@/components/AppShell";
import { HomeContentClient } from "@/components/HomeContentClient";
import { HERO_STORIES, STORIES, VIDEOS } from "@/data/mockContent";

export default function HomePage() {
  const latestStories = STORIES.slice(0, 6);
  const latestVideos = VIDEOS.slice(0, 8);

  return (
    <AppShell defaultCollapsed={false} topBarMode="default">
      <HomeContentClient
        heroSlides={HERO_STORIES}
        latestStories={latestStories}
        latestVideos={latestVideos}
      />
    </AppShell>
  );
}
