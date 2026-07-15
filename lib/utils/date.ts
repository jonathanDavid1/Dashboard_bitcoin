export function formatChartDate(timestamp: number, timeframe: string): string {
  const date = new Date(timestamp);

  if (timeframe === "24h") {
    return date.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  if (timeframe === "7d") {
    return date.toLocaleString("es-ES", {
      weekday: "short",
      hour: "2-digit",
    });
  }

  return date.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "short",
  });
}
