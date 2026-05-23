"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function CodeEntryCard({
  onSubmit,
  isLoading,
}: {
  onSubmit: (inviteCode: string) => void;
  isLoading?: boolean;
}) {
  const [inviteCode, setInviteCode] = useState("");

  const digits = useMemo(() => {
    const cleaned = inviteCode.replace(/\D/g, "").slice(0, 6);
    return cleaned.padEnd(6, " ").split("");
  }, [inviteCode]);

  const handleSubmit = () => {
    const code = inviteCode.replace(/\D/g, "").slice(0, 6);
    if (code.length !== 6) {
      toast.error("Please enter a valid 6-digit code");
      return;
    }
    onSubmit(code);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-orange-600 sm:text-4xl">
          Train Smarter, Not Harder
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">
          Our TRIZ training programs equip you with tools to analyze, innovate, and optimize solutions in any industry.
          Become a systematic thinker and problem solver.
        </p>
      </div>

      <div className="mx-auto w-full max-w-4xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-10">
        <h2 className="text-center text-xl font-semibold text-gray-900 sm:text-2xl">
          Enter the code provided by your trainer
        </h2>

        {/* Input */}
        <div className="mx-auto mt-6 max-w-xl">
          <Input
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value)}
            placeholder="Enter 6-digit code"
            inputMode="numeric"
            className="h-12 rounded-xl text-center text-lg tracking-widest"
            disabled={isLoading}
          />
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Example: 339023
          </p>
        </div>

        {/* Boxes preview */}
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          {digits.map((c, i) => (
            <div
              key={i}
              className="flex h-14 w-14 items-center justify-center rounded-xl border border-orange-300 text-xl font-semibold text-orange-600"
            >
              {c === " " ? "" : c}
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            className="h-12 w-full max-w-xl rounded-xl bg-orange-500 text-base font-semibold hover:bg-orange-600"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
