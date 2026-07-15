export interface PriceData {
  usd: number;
  usd24hChange: number;
  lastUpdated: string;
}

export interface ChartPoint {
  timestamp: number;
  price: number;
}

export interface DayMetrics {
  high24h: number;
  low24h: number;
  volume24h: number;
  marketCap: number;
  priceChange24h: number;
  priceChangePercentage24h: number;
}

export interface BitcoinChartData {
  points: ChartPoint[];
  timeframe: string;
}
