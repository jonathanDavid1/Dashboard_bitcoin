export interface Timeframe {
  label: string;
  value: string;
  days: number;
}

export const TIMEFRAMES: Timeframe[] = [
  { label: "24H", value: "24h", days: 1 },
  { label: "7D", value: "7d", days: 7 },
  { label: "30D", value: "30d", days: 30 },
  { label: "90D", value: "90d", days: 90 },
  { label: "1A", value: "1y", days: 365 },
];

export const DEFAULT_TIMEFRAME = TIMEFRAMES[0];

export function getTimeframeByValue(value: string): Timeframe {
  return TIMEFRAMES.find((t) => t.value === value) ?? DEFAULT_TIMEFRAME;
}
