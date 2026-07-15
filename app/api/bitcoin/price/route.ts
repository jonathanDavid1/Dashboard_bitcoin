import { NextResponse } from "next/server";
import { fetchBitcoinPrice } from "@/lib/coingecko/client";

export async function GET() {
  try {
    const data = await fetchBitcoinPrice();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "No se pudo obtener el precio de Bitcoin" },
      { status: 500 }
    );
  }
}
