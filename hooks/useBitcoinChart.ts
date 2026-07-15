"use client";

import { useCallback, useEffect, useState } from "react";
import type { ChartPoint } from "@/types/bitcoin";
import { DEFAULT_TIMEFRAME } from "@/lib/constants/timeframes";

export function useBitcoinChart(initialTimeframe = DEFAULT_TIMEFRAME.value) {
  const [timeframe, setTimeframe] = useState(initialTimeframe);
  const [data, setData] = useState<ChartPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchChart = useCallback(async (tf: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/bitcoin/chart?timeframe=${tf}`);
      if (!res.ok) throw new Error("Error al obtener gráfica");
      const json = await res.json();
      setData(json.points);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchChart(timeframe);
  }, [timeframe, fetchChart]);

  return { data, timeframe, setTimeframe, isLoading, error };
}
