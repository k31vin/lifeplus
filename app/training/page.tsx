import { Suspense } from "react";
import { TrainingExplorer } from "@/components/training-explorer";
import { BlockFallback, PageIntro } from "@/components/ui";
import type { SearchParams } from "@/lib/params";

export const metadata = {
  title: "Training programmes",
  description:
    "Search Life Plus courses by level and category: medical programmes, health and safety, rescue services, and general.",
};

export default function TrainingPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <PageIntro
        eyebrow="Training"
        title="Training programmes"
        lede="Five courses are published, with the levels and categories used on the current site. Rescue Services, General, and Intermediate are on the filters and have no course assigned."
      />
      <Suspense fallback={<BlockFallback label="Loading courses" />}>
        <TrainingExplorer searchParams={searchParams} />
      </Suspense>
    </>
  );
}
