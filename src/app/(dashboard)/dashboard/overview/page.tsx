
import ActivityPage from "./activity/page";
import Metrics from "./metrics/page";
import DashboardPage from "./stats/page";

export default function OverviewLayoutPage({
  searchParams,
}: {
  searchParams: { page?: string; limit?: string; sort?: string; q?: string };
}) {
  return (
    <div className="flex flex-col gap-4 lg:gap-6">
     <Metrics />
     <DashboardPage />
      <ActivityPage searchParams={searchParams} />
    </div>
  );
}
