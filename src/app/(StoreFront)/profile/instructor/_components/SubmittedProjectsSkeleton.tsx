import { Skeleton } from "@/components/ui/skeleton";

export default function SubmittedProjectsSkeleton() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
      <Skeleton className="h-10 w-72" />
      <div className="mt-6 space-y-6">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="rounded-xl border bg-white p-4 sm:p-5">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <Skeleton className="h-28 w-full rounded-lg sm:w-44" />
              <div className="flex-1 space-y-3">
                <Skeleton className="h-5 w-56" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-10/12" />
                <div className="mt-4 flex gap-3">
                  <Skeleton className="h-10 w-32 rounded-lg" />
                  <Skeleton className="h-10 w-36 rounded-lg" />
                  <Skeleton className="h-10 w-28 rounded-lg" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
