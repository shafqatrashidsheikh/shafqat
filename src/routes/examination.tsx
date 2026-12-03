import { createFileRoute } from "@tanstack/react-router";
import { ExaminationContent } from "@/components/site/ExaminationContent";
import { formatOfficialSyncLabel, mergeOfficialUpdates } from "@/lib/official-updates";
import { fetchLiveJkboteNotices } from "@/server/cda/jkbote-notices";

export const Route = createFileRoute("/examination")({
  loader: async () => {
    const live = await fetchLiveJkboteNotices({ data: { limit: 40 } }).catch(() => null);
    const allExamItems = mergeOfficialUpdates(live?.notices).filter(
      (item) => item.category === "Examination",
    );
    const resultItems = allExamItems
      .filter((item) => /result|re-?evaluation|gazette/i.test(item.title))
      .slice(0, 3);
    const scheduleItems = allExamItems.slice(0, 4);

    return {
      scheduleItems,
      resultItems,
      latestExamDate: allExamItems[0]?.date ?? null,
      syncLabel: formatOfficialSyncLabel(live?.fetchedAt),
      liveOk: Boolean(live?.ok && live.notices.length > 0),
    };
  },
  staleTime: 5 * 60_000,
  head: () => ({
    meta: [
      { title: "Examination & Results — GPW Srinagar" },
      {
        name: "description",
        content:
          "Examination notices, date sheets, schedules and JKBOTE results for Government Polytechnic for Women, Srinagar.",
      },
      { property: "og:title", content: "Examination & Results — GPW Srinagar" },
      { property: "og:url", content: "/examination" },
    ],
    links: [{ rel: "canonical", href: "/examination" }],
  }),
  component: ExaminationPage,
});

function ExaminationPage() {
  const { scheduleItems, resultItems, latestExamDate, syncLabel, liveOk } = Route.useLoaderData();

  return (
    <ExaminationContent
      scheduleItems={scheduleItems}
      resultItems={resultItems}
      latestExamDate={latestExamDate}
      syncLabel={syncLabel}
      liveOk={liveOk}
    />
  );
}
