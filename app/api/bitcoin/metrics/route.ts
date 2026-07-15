import { NextResponse } from "next/server";
import { fetchBitcoinMetrics } from "@/lib/coingecko/client";

export async function GET() {
  try {
    const data = await fetchBitcoinMetrics();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "No se pudieron obtener las métricas de Bitcoin" },
      { status: 500 }
    );
  }
}
