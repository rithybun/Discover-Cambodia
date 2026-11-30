import { AppShell } from "@/components/AppShell";
import { VideosHeaderClient } from "@/components/PageHeaderClient";
import { VideosGridClient } from "@/components/VideosGridClient";
import { VIDEOS } from "@/data/mockContent";

export default function VideosPage() {
  return (
    <AppShell defaultCollapsed={false} topBarMode="default">
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-6 px-4 pb-12 pt-2 sm:px-6">
        <VideosHeaderClient />
        <VideosGridClient videos={VIDEOS} />
      </div>
    </AppShell>
  );
}
