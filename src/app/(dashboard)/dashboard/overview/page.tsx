import OverviewStats from "@/features/admin/analytics/components/Overview";
import DashboardStats from "@/features/admin/analytics/components/Stats";
import ActivityPage from "./activity/page";

export const dynamic = "force-dynamic";
export default function OverviewLayoutPage({
  searchParams,
}: {
  searchParams: { page?: string; limit?: string; sort?: string; q?: string };
}) {
  return (
    <div className="flex flex-col gap-4 lg:gap-6">
      <OverviewStats />
      <DashboardStats />
      <ActivityPage searchParams={searchParams} />
    </div>
  );
}
