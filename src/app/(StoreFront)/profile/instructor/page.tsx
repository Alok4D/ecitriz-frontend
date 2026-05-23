"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import CodeEntryCard from "./_components/CodeEntryCard";
import JoinSuccessCard from "./_components/JoinSuccessCard";
import TrainerProfileCard from "./_components/TrainerProfileCard";
import SubmittedProjectRow from "../all/_components/SubmittedProjectRow";
import SubmittedProjectsSkeleton from "./_components/SubmittedProjectsSkeleton";

import {
  useConnectTrainerMutation,
  useGetMyProfileQuery,
  useGetUserProfileByIdQuery,
} from "@/lib/feature/User/userApi";

type Step = "enter" | "success" | "profile";

// temporary projects until you add an endpoint
const projects = [
  { id: "p1", title: "Everyday Coffee Cup", hasComment: true },
  { id: "p2", title: "Everyday Coffee Cup", hasComment: true },
];

export default function InstructorPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("enter");

  const { data: meData, isLoading: meLoading, isError: meError, refetch } =
    useGetMyProfileQuery();

  const me = meData?.data ?? null;

  // ✅ connected = has referredBy
  const trainerId: string | null = me?.referredBy ?? null;
  const isConnected = Boolean(trainerId);

  // ✅ fetch trainer by id (works for already connected users)
  const {
    data: trainerByIdRes,
    isLoading: trainerLoading,
    isError: trainerError,
  } = useGetUserProfileByIdQuery(trainerId as string, {
    skip: !trainerId || step !== "profile",
  });

  const trainer = trainerByIdRes?.data ?? null;

  const [connectTrainer, { isLoading: isConnecting }] =
    useConnectTrainerMutation();

  // ✅ auto step based on connection state
  useEffect(() => {
    if (meLoading) return;

    if (meError) {
      setStep("enter");
      return;
    }

    setStep(isConnected ? "profile" : "enter");
  }, [meLoading, meError, isConnected]);

  const handleConnect = async (inviteCode: string) => {
    try {
      await connectTrainer({ inviteCode }).unwrap();
      toast.success("Trainer connected successfully!");
      setStep("success");

      // ✅ refresh /me so trainerId becomes available
      await refetch();
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to connect trainer");
    }
  };

  if (meLoading) {
    return (
      <div className="space-y-8 bg-white px-4 sm:p-6 lg:px-8 rounded-xl shadow-none">
        <SubmittedProjectsSkeleton />
      </div>
    );
  }

  return (
    <div className="space-y-8 bg-white px-4 sm:p-6 lg:px-8 rounded-xl shadow-none">
      {/* ✅ show entry only if NOT connected */}
      {!isConnected && step === "enter" && (
        <CodeEntryCard onSubmit={handleConnect} isLoading={isConnecting} />
      )}

      {/* ✅ show success only right after connect */}
      {!isConnected && step === "success" && (
        <JoinSuccessCard onViewProfile={() => setStep("profile")} />
      )}

      {/* ✅ connected profile view */}
      {step === "profile" && (
        <>
          <TrainerProfileCard
            trainer={trainer}
            isLoading={trainerLoading}
            onSubmitProject={() =>
              router.push("/project/create?type=known-parameter")
            }
          />

          {trainerLoading ? (
            <SubmittedProjectsSkeleton />
          ) : trainerError ? (
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <p className="text-sm text-red-500">
                Failed to load trainer profile.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
              <h2 className="text-3xl font-semibold text-orange-600">
                Submitted Projects
              </h2>

              <div className="mt-6 space-y-6">
                {projects.map((p) => (
                  <SubmittedProjectRow
                    key={p.id}
                    projectId={p.id}
                    title={p.title}
                    hasComment={p.hasComment}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
