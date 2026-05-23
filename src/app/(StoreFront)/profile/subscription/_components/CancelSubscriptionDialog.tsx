"use client";

import { ReactNode } from "react";
import { Check } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function CancelSubscriptionDialog({
  trigger,
}: {
  trigger?: ReactNode;
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {trigger ?? <button className="hidden" />}
      </AlertDialogTrigger>

      <AlertDialogContent className="max-w-3xl rounded-xl p-0">
        <div className="p-10 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-500/20">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500">
              <Check className="h-7 w-7 text-white" />
            </div>
          </div>

          <AlertDialogHeader className="mt-6 items-center">
            <AlertDialogTitle className="text-2xl font-semibold text-orange-600">
              Cancel Subscription
            </AlertDialogTitle>
          </AlertDialogHeader>

          <p className="mt-2 text-sm text-muted-foreground">
            Are you Sure you want to cancel your subscription
          </p>

          <AlertDialogFooter className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <AlertDialogCancel className="h-11 w-52 rounded-lg border">
              No, Don’t Cancel
            </AlertDialogCancel>

            <AlertDialogAction className="h-11 w-52 rounded-lg border border-red-300 bg-white text-red-500 hover:bg-red-50">
              Yes, Cancel
            </AlertDialogAction>
          </AlertDialogFooter>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
