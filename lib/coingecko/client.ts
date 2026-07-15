import type { ChartPoint, DayMetrics, PriceData } from "@/types/bitcoin";

const BASE_URL = "https://api.coingecko.com/api/v3";

interface FetchOptions {
  revalidate?: number;
}

async function coingeckoFetch<T>(
  path: string,
  options: FetchOptions = {}
): Promise<T> {
  const apiKey = process.env.COINGECKO_API_KEY;
  const headers: HeadersInit = {
    Accept: "application/json",
  };

  if (apiKey) {
    headers["x-cg-demo-api-key"] = apiKey;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    headers,
    next: { revalidate: options.revalidate ?? 60 },
  });

  if (!response.ok) {
    throw new Error(`CoinGecko error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

interface SimplePriceResponse {
  bitcoin: {
    usd: number;
    usd_24h_change?: number;
    last_updated_at?: number;
  };
}

interface MarketChartResponse {
  prices: [number, number][];
}

interface CoinDetailResponse {
  market_data: {
    current_price: { usd: number };
    high_24h: { usd: number };
    low_24h: { usd: number };
    total_volume: { usd: number };
    market_cap: { usd: number };
    price_change_24h: number;
    price_change_percentage_24h: number;
  };
}

export async function fetchBitcoinPrice(): Promise<PriceData> {
  const data = await coingeckoFetch<SimplePriceResponse>(
    "/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true&include_last_updated_at=true"
  );

  return {
    usd: data.bitcoin.usd,
    usd24hChange: data.bitcoin.usd_24h_change ?? 0,
    lastUpdated: data.bitcoin.last_updated_at
      ? new Date(data.bitcoin.last_updated_at * 1000).toISOString()
      : new Date().toISOString(),
  };
}

export async function fetchBitcoinChart(days: number): Promise<ChartPoint[]> {
  const data = await coingeckoFetch<MarketChartResponse>(
    `/coins/bitcoin/market_chart?vs_currency=usd&days=${days}`
  );

  return data.prices.map(([timestamp, price]) => ({
    timestamp,
    price,
  }));
}

export async function fetchBitcoinMetrics(): Promise<DayMetrics> {
  const data = await coingeckoFetch<CoinDetailResponse>(
    "/coins/bitcoin?localization=false&tickers=false&community_data=false&developer_data=false"
  );

  const { market_data: md } = data;

  return {
    high24h: md.high_24h.usd,
    low24h: md.low_24h.usd,
    volume24h: md.total_volume.usd,
    marketCap: md.market_cap.usd,
    priceChange24h: md.price_change_24h,
    priceChangePercentage24h: md.price_change_percentage_24h,
  };
}

export function transformChartData(points: ChartPoint[]) {
  return points.map((point) => ({
    ...point,
    date: point.timestamp,
  }));
}
