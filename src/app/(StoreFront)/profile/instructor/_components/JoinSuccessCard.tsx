"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function JoinSuccessCard({
  onViewProfile,
}: {
  onViewProfile: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-5xl rounded-2xl bg-white py-14 text-center shadow-sm ring-1 ring-black/5">
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-500/20">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500">
          <Check className="h-7 w-7 text-white" />
        </div>
      </div>

      <h2 className="mt-6 text-3xl font-semibold text-orange-600">
        🏆 Well Done!
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
        Your achievement has been recorded. You’re making great progress!
      </p>

      <div className="mt-8 flex justify-center">
        <Button
          onClick={onViewProfile}
          className="h-11 rounded-lg bg-orange-500 px-8 font-semibold hover:bg-orange-600"
        >
          View Trainer Profile
        </Button>
      </div>
    </div>
  );
}
