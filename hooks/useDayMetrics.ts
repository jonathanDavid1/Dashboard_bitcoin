"use client";

import { useCallback, useEffect, useState } from "react";
import type { DayMetrics } from "@/types/bitcoin";

const POLL_INTERVAL = 60_000;

export function useDayMetrics() {
  const [data, setData] = useState<DayMetrics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMetrics = useCallback(async () => {
    try {
      const res = await fetch("/api/bitcoin/metrics");
      if (!res.ok) throw new Error("Error al obtener métricas");
      const json = await res.json();
      setData(json);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMetrics();
    const interval = setInterval(fetchMetrics, POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchMetrics]);

  return { data, isLoading, error, refetch: fetchMetrics };
}
