import React from "react";
import { ShoppingCart, DollarSign, Percent, Users } from "lucide-react";

// Types
type StatCardData = {
  id: string;
  label: string;
  value: string | number;
  icon: React.ReactNode;
  iconBgColor: string;
  iconColor: string;
};

type OverviewStatsProps = {
  data?: StatCardData[];
};

export default function OverviewStats({ data }: OverviewStatsProps) {
  const statsData: StatCardData[] = data || [
    {
      id: "total-orders",
      label: "Total Orders",
      value: "1200",
      icon: <ShoppingCart className="w-5 h-5" />,
      iconBgColor: "bg-[#F7F7F7]",
      iconColor: "text-[#F86502]",
    },
    {
      id: "total-order-value",
      label: "Total Order Value",
      value: "220000",
      icon: <DollarSign className="w-5 h-5" />,
      iconBgColor: "bg-[#F7F7F7]",
      iconColor: "text-[#F86502]",
    },
    {
      id: "total-commission",
      label: "Total Commission",
      value: "55000",
      icon: <Percent className="w-5 h-5" />,
      iconBgColor: "bg-[#F7F7F7]",
      iconColor: "text-[#F86502]",
    },
    {
      id: "service-providers",
      label: "Service Provider",
      value: "1000",
      icon: <Users className="w-5 h-5" />,
      iconBgColor: "bg-[#F7F7F7]",
      iconColor: "text-[#F86502]",
    },
  ];

  return (
    <section className="w-full @container">
      {/* Header */}
      <div className="mb-4 @sm:mb-6">
        <h1 className="text-xl @sm:text-2xl @lg:text-3xl font-medium py-3 @sm:py-4">
          Overview
        </h1>
      </div>

      {/* Stats Grid - Container Query breakpoints */}
      <div className="grid grid-cols-1 @sm:grid-cols-2 @4xl:grid-cols-4 gap-3 @sm:gap-4 @lg:gap-5">
        {statsData.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>
    </section>
  );
}

// Client Component for individual stat card
type StatCardProps = {
  stat: StatCardData;
};

function StatCard({ stat }: StatCardProps) {
  return (
    <article
      className="bg-white rounded-lg @sm:rounded-xl px-4 py-5 @sm:px-5 @sm:py-6 @lg:px-6 @lg:py-12 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200"
      aria-label={`${stat.label}: ${stat.value}`}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Value and Label */}
        <div className="flex-1 min-w-0">
          <p className="text-xl @sm:text-2xl @lg:text-3xl font-bold text-gray-900 mb-1 @sm:mb-2 truncate">
            {typeof stat.value === "number"
              ? stat.value.toLocaleString()
              : stat.value}
          </p>
          <p className="text-xs @sm:text-sm font-medium text-gray-600 line-clamp-2">
            {stat.label}
          </p>
        </div>

        {/* Icon */}
        <div
          className={`${stat.iconBgColor} ${stat.iconColor} p-2 @sm:p-2.5 @lg:p-3 rounded-lg shrink-0`}
          aria-hidden="true"
        >
          {stat.icon}
        </div>
      </div>
    </article>
  );
}
