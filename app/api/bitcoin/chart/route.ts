import { NextRequest, NextResponse } from "next/server";
import { fetchBitcoinChart } from "@/lib/coingecko/client";
import { getTimeframeByValue } from "@/lib/constants/timeframes";

export async function GET(request: NextRequest) {
  const timeframe = request.nextUrl.searchParams.get("timeframe") ?? "24h";
  const { days, value } = getTimeframeByValue(timeframe);

  try {
    const points = await fetchBitcoinChart(days);
    return NextResponse.json({ points, timeframe: value });
  } catch {
    return NextResponse.json(
      { error: "No se pudo obtener la gráfica de Bitcoin" },
      { status: 500 }
    );
  }
}
