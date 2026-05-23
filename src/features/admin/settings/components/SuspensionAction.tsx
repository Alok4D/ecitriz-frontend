"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useUpdateUserStatusMutation } from "@/lib/feature/Auth/authApi";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export function SuspensionAction({ userId, userName }: { userId: string; userName: string }) {
  const [open, setOpen] = useState(false);
  const [updateStatus, { isLoading }] = useUpdateUserStatusMutation();
  const router = useRouter();

  const handleEndSuspension = async () => {
    try {
      await updateStatus({ id: userId, status: "ACTIVE" }).unwrap();
      toast.success(`Suspension ended for ${userName}`);
      setOpen(false);
      router.refresh(); // Refresh server component data
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to end suspension");
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button
          className="rounded-md bg-[#10B981] px-4 py-2 text-sm font-medium text-white hover:bg-[#059669] transition h-9"
          disabled={isLoading}
        >
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "End Suspension"}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This will reactivate the account for <strong>{userName}</strong>. They will regain access to all features immediately.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              handleEndSuspension();
            }}
            disabled={isLoading}
            className="bg-[#10B981] hover:bg-[#059669]"
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Yes, Reactivate
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
