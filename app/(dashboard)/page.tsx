"use client";

import { BitcoinChart } from "@/components/charts/BitcoinChart";
import { DashboardMetrics } from "@/components/metrics/DashboardMetrics";
import { useBitcoinChart } from "@/hooks/useBitcoinChart";
import { useBitcoinPrice } from "@/hooks/useBitcoinPrice";
import { useDayMetrics } from "@/hooks/useDayMetrics";

export default function DashboardPage() {
  const { data: price, isLoading: priceLoading } = useBitcoinPrice();
  const { data: metrics, isLoading: metricsLoading } = useDayMetrics();
  const {
    data: chartData,
    timeframe,
    setTimeframe,
    isLoading: chartLoading,
  } = useBitcoinChart();

  return (
    <div className="flex flex-col gap-4 md:gap-6 max-w-7xl mx-auto w-full">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-white">
          Dashboard Bitcoin
        </h1>
        <p className="text-sm text-btc-muted mt-1">
          Precio y métricas en tiempo real vía CoinGecko
        </p>
      </div>

      <BitcoinChart
        data={chartData}
        timeframe={timeframe}
        onTimeframeChange={setTimeframe}
        isLoading={chartLoading}
      />

      <DashboardMetrics
        price={price}
        metrics={metrics}
        isLoading={priceLoading || metricsLoading}
      />
    </div>
  );
}
