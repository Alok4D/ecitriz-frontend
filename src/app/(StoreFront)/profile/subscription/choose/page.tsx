import SubscriptionPlanCard from "./_components/SubscriptionPlanCard";

export default function ChooseSubscriptionPlanPage() {
  // ✅ In real app, decide which layout to show
  const showTwoCards = true; // Standard + Pro screenshot

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold text-orange-600">
        Choose Your Subscription Plan
      </h1>

      {showTwoCards ? (
        <div className="grid gap-8 lg:grid-cols-2">
          <SubscriptionPlanCard plan="standard" variant="solid" />
          <SubscriptionPlanCard plan="pro" variant="outline" />
        </div>
      ) : (
        <div className="max-w-sm">
          <SubscriptionPlanCard plan="pro" variant="solid" />
        </div>
      )}
    </div>
  );
}
