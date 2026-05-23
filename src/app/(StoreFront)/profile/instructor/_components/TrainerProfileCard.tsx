"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

type Trainer = {
  id: string;
  firstName?: string;
  lastName?: string;
  image?: string | null;
  bio?: string | null;
  specialization?: string[];
};

function TrainerProfileSkeleton() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-10 w-80" />
        <Skeleton className="mt-2 h-4 w-64" />
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Skeleton className="h-32 w-32 rounded-xl" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-4 w-60" />
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
          </div>
        </div>
      </div>

      <Skeleton className="h-12 w-full rounded-xl" />
    </div>
  );
}

export default function TrainerProfileCard({
  trainer,
  isLoading,
  onSubmitProject,
}: {
  trainer?: Trainer | null;
  isLoading?: boolean;
  onSubmitProject: () => void;
}) {
  if (isLoading) return <TrainerProfileSkeleton />;

  const name =
    `${trainer?.firstName ?? ""} ${trainer?.lastName ?? ""}`.trim() || "Trainer";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-semibold text-orange-600">
          Meet Your Expert Trainer
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Personalized guidance, proven results.
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative h-32 w-32 overflow-hidden rounded-xl bg-gray-100">
            <Image
              src={trainer?.image || "/images/profile/default-avatar.png"}
              alt="trainer"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-2 text-sm">
            <p>
              <span className="font-medium">Name:</span> {name}
            </p>

            {!!trainer?.specialization?.length && (
              <p>
                <span className="font-medium">Specialization:</span>{" "}
                {trainer.specialization.join(", ")}
              </p>
            )}

            <p className="text-muted-foreground">
              <span className="font-medium text-gray-900">Bio:</span>{" "}
              {trainer?.bio ||
                "This trainer will guide you through your learning journey with structured feedback and practical support."}
            </p>
          </div>
        </div>
      </div>

      <Button
        onClick={onSubmitProject}
        className="h-12 w-full rounded-xl bg-orange-500 text-base font-semibold hover:bg-orange-600"
      >
        Submit Your Project
      </Button>
    </div>
  );
}
