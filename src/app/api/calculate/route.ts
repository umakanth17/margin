import { NextResponse } from "next/server";
import { calculateUnitEconomics } from "@/lib/finance";
import type { CalculatorInput } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<CalculatorInput>;
    if (typeof body.sellingPrice !== "number" || body.sellingPrice < 0) {
      return NextResponse.json({ error: "Valid sellingPrice is required" }, { status: 400 });
    }
    const result = calculateUnitEconomics({
      sellingPrice: body.sellingPrice,
      productCost: Number(body.productCost ?? 0),
      shippingCost: Number(body.shippingCost ?? 0),
      paymentFeePct: Number(body.paymentFeePct ?? 2.9),
      advertisingCost: Number(body.advertisingCost ?? 0),
      refundAllowancePct: Number(body.refundAllowancePct ?? 0),
      otherCosts: Number(body.otherCosts ?? 0),
      orderVolume: Number(body.orderVolume ?? 1),
      currency: body.currency ?? "USD",
    });
    return NextResponse.json({ result });
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }
}
