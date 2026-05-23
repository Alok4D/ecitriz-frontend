import { FilterOption } from "../types";

export const TIME_RANGE_OPTIONS: FilterOption[] = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

export const CHART_COLORS = {
  serviceProvider: "#F86502", // Blue
  admin: "#F86502", // Light Blue
} as const;
