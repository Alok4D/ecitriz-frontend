import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Plan = "standard" | "pro";

const data: Record<
  Plan,
  { title: string; price: string; features: string[]; cta: string }
> = {
  standard: {
    title: "Standard",
    price: "12$ Per month",
    features: [
      "All Basic Features",
      "Create new project",
      "Create Unlimited contradiction",
      "Save project for further research",
      "Can edit project anytime you want",
      "Training & consultation",
      "Advanced analytics & reporting",
    ],
    cta: "Continue With Standard",
  },
  pro: {
    title: "Pro",
    price: "399$ Per year",
    features: [
      "All Standard features",
      "Buy once for a year",
      "Get special discount on yearly plan",
    ],
    cta: "Continue With Pro",
  },
};

export default function SubscriptionPlanCard({
  plan,
  variant,
}: {
  plan: Plan;
  variant: "solid" | "outline";
}) {
  const d = data[plan];

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-7">
      <div className="text-center">
        <p className="text-lg font-medium">{d.title}</p>

        <div
          className={cn(
            "mx-auto mt-3 inline-flex items-center justify-center rounded-md px-6 py-2 text-base font-semibold",
            variant === "solid"
              ? "bg-orange-500 text-white"
              : "bg-orange-100/60 text-orange-600"
          )}
        >
          {d.price}
        </div>
      </div>

      <div className="mt-6">
        <p className="text-lg font-semibold">Features</p>

        <ul className="mt-4 space-y-3 text-sm text-gray-700">
          {d.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-500" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8">
        <Button
          className={cn(
            "h-11 w-full rounded-lg font-semibold",
            variant === "solid"
              ? "bg-orange-500 hover:bg-orange-600"
              : "bg-white text-orange-600 ring-1 ring-orange-300 hover:bg-orange-50"
          )}
        >
          {d.cta} <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
