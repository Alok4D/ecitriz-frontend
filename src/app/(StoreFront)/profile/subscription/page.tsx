"use client";

import { useState } from "react";
import SubscriptionCurrentCard from "./_components/SubscriptionCurrentCard";
import CancelSubscriptionDialog from "./_components/CancelSubscriptionDialog";

type Plan = "basic" | "standard" | "pro";

export default function SubscriptionPage() {
    // ✅ replace from API
    const [currentPlan] = useState<Plan>("standard");

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-semibold text-orange-600">
                Your Current Subscription
            </h1>

            <SubscriptionCurrentCard plan={currentPlan} />

            {/* Modal (Cancel Subscription) */}
            <CancelSubscriptionDialog />
        </div>
    );
}
