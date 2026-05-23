"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import CancelSubscriptionDialog from "./CancelSubscriptionDialog";

type Plan = "basic" | "standard" | "pro";

const planData: Record<
  Plan,
  {
    title: string;
    priceTag: string; // e.g. "Free" or "12$ Per month"
    priceStyle: "solid" | "soft";
    features: string[];
    showCancel?: boolean;
  }
> = {
  basic: {
    title: "Basic",
    priceTag: "Free",
    priceStyle: "soft",
    features: [
      "Access to AI-powered contradiction",
      "Explore basic TRIZ principles",
      "Create Unlimited contradiction",
    ],
    showCancel: false,
  },
  standard: {
    title: "Standard",
    priceTag: "12$ Per month",
    priceStyle: "solid",
    features: [
      "All Basic Features",
      "Create new project",
      "Create Unlimited contradiction",
      "Save project for further research",
      "Can edit project anytime you want",
      "Training & consultation",
      "Advanced analytics & reporting",
    ],
    showCancel: true,
  },
  pro: {
    title: "Pro",
    priceTag: "399$ Per year",
    priceStyle: "soft",
    features: [
      "All Standard features",
      "Buy once for a year",
      "Get special discount on yearly plan",
    ],
    showCancel: true,
  },
};

export default function SubscriptionCurrentCard({ plan }: { plan: Plan }) {
  const d = planData[plan];

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
      <div className="text-center">
        <p className="text-lg font-medium text-gray-900">{d.title}</p>

        <div
          className={cn(
            "mx-auto mt-3 inline-flex items-center justify-center rounded-md px-6 py-2 text-base font-semibold",
            d.priceStyle === "solid"
              ? "bg-orange-500 text-white"
              : "bg-orange-100/60 text-orange-600"
          )}
        >
          {d.priceTag}
        </div>
      </div>

      <div className="mt-6">
        <p className="text-lg font-semibold text-gray-900">Features</p>

        <ul className="mt-4 space-y-3 text-sm text-gray-700">
          {d.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-500" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className={cn("mt-7", d.showCancel ? "flex gap-3" : "")}>
        {d.showCancel ? (
          <>
            <CancelSubscriptionDialog
              trigger={
                <Button
                  variant="outline"
                  className="h-11 flex-1 rounded-lg border-orange-300 text-orange-600 hover:bg-orange-50"
                >
                  Cancel Subscription
                </Button>
              }
            />

            <Button asChild className="h-11 flex-1 rounded-lg bg-orange-500 hover:bg-orange-600">
              <Link href="/profile/subscription/choose">Update Subscription</Link>
            </Button>
          </>
        ) : (
          <Button asChild className="h-11 w-full rounded-lg bg-orange-500 hover:bg-orange-600">
            <Link href="/profile/subscription/choose">Update Subscription</Link>
          </Button>
        )}
      </div>
    </div>
  );
}
