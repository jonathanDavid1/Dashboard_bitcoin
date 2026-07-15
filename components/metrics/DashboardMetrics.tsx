"use client";

import { TrendingDown, TrendingUp, DollarSign, BarChart2 } from "lucide-react";
import type { DayMetrics, PriceData } from "@/types/bitcoin";
import { formatCompact, formatPercentage, formatPrice } from "@/lib/utils/format";
import { MetricCard } from "./MetricCard";
import { MetricsGrid } from "./MetricsGrid";

interface DashboardMetricsProps {
  price: PriceData | null;
  metrics: DayMetrics | null;
  isLoading?: boolean;
}

function MetricSkeleton() {
  return (
    <div className="rounded-xl border border-btc-border bg-btc-card p-4 md:p-5 animate-pulse">
      <div className="h-3 w-20 bg-btc-border rounded mb-3" />
      <div className="h-6 w-28 bg-btc-border rounded" />
    </div>
  );
}

export function DashboardMetrics({
  price,
  metrics,
  isLoading,
}: DashboardMetricsProps) {
  if (isLoading || !price || !metrics) {
    return (
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <MetricSkeleton key={i} />
        ))}
      </div>
    );
  }

  const isPositive = price.usd24hChange >= 0;

  return (
    <MetricsGrid>
      <MetricCard
        label="Precio actual"
        value={formatPrice(price.usd)}
        subValue={`${formatPercentage(price.usd24hChange)} (24h)`}
        trend={isPositive ? "up" : "down"}
        icon={<DollarSign size={16} />}
      />
      <MetricCard
        label="Máximo 24h"
        value={formatPrice(metrics.high24h)}
        icon={<TrendingUp size={16} />}
      />
      <MetricCard
        label="Mínimo 24h"
        value={formatPrice(metrics.low24h)}
        icon={<TrendingDown size={16} />}
      />
      <MetricCard
        label="Volumen 24h"
        value={formatCompact(metrics.volume24h)}
        subValue={`Cap: ${formatCompact(metrics.marketCap)}`}
        icon={<BarChart2 size={16} />}
      />
    </MetricsGrid>
  );
}
