import { AppShell } from "@/components/AppShell";
import { HomeContentClient } from "@/components/HomeContentClient";
import { HERO_STORIES, STORIES, VIDEOS } from "@/data/mockContent";

export default function HomePage() {
  const latestStories = STORIES.slice(0, 6);
  const latestVideos = VIDEOS.slice(0, 8);
  const mainHero = HERO_STORIES[0];
  const sideHeroes = HERO_STORIES.slice(1, 3);

  return (
    <AppShell defaultCollapsed={false} topBarMode="default">
      <HomeContentClient
        mainHero={mainHero}
        sideHeroes={sideHeroes}
        latestStories={latestStories}
        latestVideos={latestVideos}
      />
    </AppShell>
  );
}
