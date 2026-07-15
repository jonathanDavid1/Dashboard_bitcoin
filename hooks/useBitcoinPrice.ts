"use client";

import { useCallback, useEffect, useState } from "react";
import type { PriceData } from "@/types/bitcoin";

const POLL_INTERVAL = 60_000;

export function useBitcoinPrice() {
  const [data, setData] = useState<PriceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPrice = useCallback(async () => {
    try {
      const res = await fetch("/api/bitcoin/price");
      if (!res.ok) throw new Error("Error al obtener precio");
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
    fetchPrice();
    const interval = setInterval(fetchPrice, POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchPrice]);

  return { data, isLoading, error, refetch: fetchPrice };
}
