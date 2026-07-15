import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";

interface MetricCardProps {
  label: string;
  value: string;
  subValue?: string;
  trend?: "up" | "down" | "neutral";
  icon?: ReactNode;
}

export function MetricCard({
  label,
  value,
  subValue,
  trend = "neutral",
  icon,
}: MetricCardProps) {
  const trendColor = {
    up: "text-btc-positive",
    down: "text-btc-negative",
    neutral: "text-btc-muted",
  }[trend];

  return (
    <Card className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-btc-muted uppercase tracking-wide">
          {label}
        </span>
        {icon && <span className="text-btc-gold">{icon}</span>}
      </div>
      <p className="text-lg md:text-xl font-semibold text-white truncate">
        {value}
      </p>
      {subValue && (
        <p className={`text-xs font-medium ${trendColor}`}>{subValue}</p>
      )}
    </Card>
  );
}
