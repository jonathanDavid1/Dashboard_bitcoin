"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ChartPoint } from "@/types/bitcoin";
import { formatChartDate } from "@/lib/utils/date";
import { formatPrice } from "@/lib/utils/format";
import { Card } from "@/components/ui/Card";
import { ChartTimeframeSelector } from "./ChartTimeframeSelector";
import { ChartSkeleton } from "./ChartSkeleton";

interface BitcoinChartProps {
  data: ChartPoint[];
  timeframe: string;
  onTimeframeChange: (value: string) => void;
  isLoading?: boolean;
}

function CustomTooltip({
  active,
  payload,
  timeframe,
}: {
  active?: boolean;
  payload?: { payload: ChartPoint }[];
  timeframe: string;
}) {
  if (!active || !payload?.length) return null;

  const point = payload[0].payload;

  return (
    <div className="rounded-lg border border-btc-border bg-btc-card px-3 py-2 shadow-lg">
      <p className="text-xs text-btc-muted">
        {formatChartDate(point.timestamp, timeframe)}
      </p>
      <p className="text-sm font-semibold text-btc-gold">
        {formatPrice(point.price)}
      </p>
    </div>
  );
}

export function BitcoinChart({
  data,
  timeframe,
  onTimeframeChange,
  isLoading,
}: BitcoinChartProps) {
  if (isLoading) return <ChartSkeleton />;

  const prices = data.map((d) => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const padding = (maxPrice - minPrice) * 0.05;

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-white">
            Bitcoin (BTC)
          </h2>
          <p className="text-xs text-btc-muted">Precio en USD</p>
        </div>
        <ChartTimeframeSelector
          value={timeframe}
          onChange={onTimeframeChange}
        />
      </div>

      <div className="h-[250px] md:h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="btcGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F7931A" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#F7931A" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#3A3A3C" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="timestamp"
              tickFormatter={(ts) => formatChartDate(ts, timeframe)}
              tick={{ fill: "#8E8E93", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              minTickGap={40}
            />
            <YAxis
              domain={[minPrice - padding, maxPrice + padding]}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              tick={{ fill: "#8E8E93", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={55}
            />
            <Tooltip content={<CustomTooltip timeframe={timeframe} />} />
            <Area
              type="monotone"
              dataKey="price"
              stroke="#F7931A"
              strokeWidth={2}
              fill="url(#btcGradient)"
              dot={false}
              activeDot={{ r: 4, fill: "#F7931A", stroke: "#1C1C1E", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
