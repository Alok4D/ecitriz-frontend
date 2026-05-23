
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";

// Step 5: Pricing Plans
export default function PricingPlans({ onNext }: { onNext: (plan: string) => void }) {
  const plans = [
    {
      name: "Basic",
      price: "Free",
      features: [
        "Access to AI-powered contradiction",
        "Explore basic TRIZ principles",
        "Create Unlimited contradiction"
      ]
    },
    {
      name: "Standard",
      price: "12$",
      period: "Per month",
      highlight: true,
      features: [
        "All Basic Features",
        "Create new project",
        "Create Unlimited contradiction",
        "Save project for further research",
        "Can edit project anytime you want",
        "Training & consultation",
        "Advanced analytics & reporting"
      ]
    },
    {
      name: "Pro",
      price: "399$",
      period: "Per year",
      features: [
        "All Standard features",
        "Buy once for a year",
        "Get special discount on yearly plan"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-orange-500 mb-4">
            Choose Your Pricing Plan
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Start free today. Explore our platform & services. Then select the suitable plan for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 ${
                plan.highlight ? "shadow-2xl border-2 border-orange-500 scale-105" : "shadow-lg"
              }`}
            >
              <h3 className="text-2xl font-bold text-center mb-4">{plan.name}</h3>
              
              <div className="text-center mb-6">
                {plan.name === "Basic" ? (
                  <div className="text-4xl font-bold text-orange-500">{plan.price}</div>
                ) : (
                  <div className={`inline-block px-6 py-3 rounded-xl ${
                    plan.highlight ? "bg-orange-500" : "bg-white border-2 border-orange-500"
                  }`}>
                    <span className={`text-3xl font-bold ${
                      plan.highlight ? "text-white" : "text-orange-500"
                    }`}>
                      {plan.price}
                    </span>
                    <span className={`text-sm ml-1 ${
                      plan.highlight ? "text-white" : "text-orange-500"
                    }`}>
                      {plan.period}
                    </span>
                  </div>
                )}
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-lg mb-4">Features</h4>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <Check size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                onClick={() => onNext(plan.name.toLowerCase())}
                className={`w-full h-11 rounded-xl font-semibold ${
                  plan.highlight
                    ? "bg-orange-500 hover:bg-orange-600 text-white"
                    : "bg-white border-2 border-orange-500 text-orange-500 hover:bg-orange-50"
                }`}
              >
                Continue With {plan.name} <ArrowRight size={18} className="ml-2" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};