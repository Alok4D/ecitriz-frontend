"use client";

import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetMyProfileQuery, useGetUserProfileByIdQuery } from "@/lib/feature/User/userApi";

function TrainerHeaderSkeleton() {
  return (
    <div className="space-y-3">
      <div>
        <Skeleton className="h-10 w-80" />
        <Skeleton className="mt-2 h-4 w-64" />
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Skeleton className="h-28 w-28 rounded-xl" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-4 w-64" />
            <Skeleton className="h-4 w-44" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TrainerHeader() {
  const { data: meData, isLoading: meLoading, isError: meError } = useGetMyProfileQuery();
  const me = meData?.data ?? null;

  const trainerId: string | null = me?.referredBy ?? null;

  const {
    data: trainerRes,
    isLoading: trainerLoading,
    isError: trainerError,
  } = useGetUserProfileByIdQuery(trainerId as string, {
    skip: !trainerId,
  });

  const trainer = trainerRes?.data ?? null;

  if (meLoading) return <TrainerHeaderSkeleton />;

  if (meError) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
        <p className="text-sm text-red-500">Failed to load your profile.</p>
      </div>
    );
  }

  // ✅ not connected yet
  if (!trainerId) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
        <h1 className="text-2xl font-semibold text-orange-600">Your Instructor</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          You haven’t connected to a trainer yet. Please enter your trainer code to view trainer details.
        </p>
      </div>
    );
  }

  if (trainerLoading) return <TrainerHeaderSkeleton />;

  if (trainerError || !trainer) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
        <h1 className="text-2xl font-semibold text-orange-600">Your Instructor</h1>
        <p className="mt-2 text-sm text-red-500">
          Trainer profile could not be loaded.
        </p>
      </div>
    );
  }

  const fullName =
    `${trainer?.firstName ?? ""} ${trainer?.lastName ?? ""}`.trim() || "Trainer";

  return (
    <div className="space-y-3">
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
          <div className="relative h-28 w-28 overflow-hidden rounded-xl bg-gray-100">
            <Image
              src={trainer?.image || "/images/profile/default-avatar.png"}
              alt="trainer"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-2 text-sm">
            <p>
              <span className="font-medium">Name:</span> {fullName}
            </p>

            {/* Experience is not in your response yet; show only if you have it later */}
            {/* {trainer?.experience && (
              <p><span className="font-medium">Experience:</span> {trainer.experience}</p>
            )} */}

            <p className="text-muted-foreground">
              <span className="font-medium text-gray-900">Bio:</span>{" "}
              {trainer?.bio ||
                "This trainer will guide you through structured learning and practical feedback to improve outcomes."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
