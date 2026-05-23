"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetMyInviteCodeQuery } from "@/lib/feature/User/userApi";

function TrainerCodeSkeleton() {
  return (
    <div className="text-center">
      <Skeleton className="mx-auto h-8 w-56" />
      <Skeleton className="mx-auto mt-3 h-4 w-80" />

      <div className="mt-6 flex justify-center gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-12 rounded-md" />
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-4">
        <Skeleton className="h-11 w-36 rounded-xl" />
        <Skeleton className="h-11 w-28 rounded-xl" />
      </div>
    </div>
  );
}

export default function TrainerCode() {
  const { data, isLoading, isError, refetch, isFetching } =
    useGetMyInviteCodeQuery();

  const inviteCode: string = data?.data?.inviteCode ?? "";
  const codeDigits = useMemo(
    () => (inviteCode ? inviteCode.split("").slice(0, 6) : []),
    [inviteCode]
  );

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!inviteCode) return toast.error("Invite code not available");

    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(inviteCode);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = inviteCode;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopied(true);
      toast.success("Trainer code copied!");
      window.setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error(err);
      toast.error("Failed to copy. Please copy manually.");
    }
  };

  if (isLoading) return <TrainerCodeSkeleton />;

  return (
    <div className="text-center">
      <h1 className="mb-2 text-2xl font-bold text-orange-600">Your Trainer Code</h1>
      <p className="mb-6 text-sm text-muted-foreground">
        Tell students to use this code to join your trainer group
      </p>

      {isError ? (
        <div className="mx-auto max-w-md rounded-xl border bg-white p-4 text-sm">
          <p className="text-red-600 font-medium">Failed to load trainer code.</p>
          <p className="mt-1 text-muted-foreground">
            Please try again.
          </p>
          <div className="mt-4 flex justify-center">
            <Button
              variant="outline"
              onClick={() => refetch()}
              className="border-orange-300 text-orange-600 hover:bg-orange-50"
            >
              Retry
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6 flex justify-center gap-3">
            {codeDigits.map((ch, i) => (
              <div
                key={i}
                className="flex h-12 w-12 items-center justify-center rounded-md border border-orange-400 text-lg font-bold text-orange-600"
              >
                {ch}
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleCopy}
              disabled={copied || !inviteCode || isFetching}
              className="gap-2 border-orange-500 text-orange-600 hover:bg-orange-50"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied!" : "Copy Code"}
            </Button>

            <Button
              className="bg-orange-500 hover:bg-orange-600"
              disabled={isFetching}
            >
              Continue
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
