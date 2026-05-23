"use client";

import { useMemo } from "react";
import { useGetMyReferralsQuery } from "@/lib/feature/User/userApi";
import TraineeCard from "./TraineeCard";
import TraineeCardSkeleton from "./TraineeCardSkeleton";

function formatDate(dateStr?: string) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default function TraineeListSection() {
  const { data, isLoading, isError, refetch } = useGetMyReferralsQuery();
  const referrals: any[] = data?.data?.referrals ?? [];

  const trainees = useMemo(() => {
    return referrals.map((t) => ({
      traineeId: String(t.id),
      name: `${t.firstName ?? ""} ${t.lastName ?? ""}`.trim(),
      totalSubmittedProjects: 0,
      joinedOn: formatDate(t.createdAt),
      showStatus: false,
    }));
  }, [referrals]);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-orange-600">
          Trainee List ({trainees.length})
        </h2>

        {isError && (
          <button
            onClick={() => refetch()}
            className="text-sm font-medium text-orange-600 hover:underline"
          >
            Retry
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <TraineeCardSkeleton key={i} />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-xl border bg-white p-4 text-sm text-red-600">
          Failed to load trainee list.
        </div>
      ) : trainees.length === 0 ? (
        <div className="rounded-xl border bg-white p-4 text-sm text-muted-foreground">
          No trainees found.
        </div>
      ) : (
        <div className="space-y-3">
          {trainees.map((t) => (
            <TraineeCard
              key={t.traineeId}
              traineeId={t.traineeId}
              name={t.name}
              totalSubmittedProjects={t.totalSubmittedProjects}
              joinedOn={t.joinedOn}
              showStatus={t.showStatus}
            />
          ))}
        </div>
      )}
    </section>
  );
}
