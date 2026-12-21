import { NextRequest, NextResponse } from "next/server";

const metricNames = new Set(["CLS", "FCP", "INP", "LCP", "TTFB"]);

export async function POST(request: NextRequest) {
  try {
    const metric = (await request.json()) as {
      name?: string;
      value?: number;
      rating?: string;
      id?: string;
      page?: string;
    };

    if (
      !metric.name ||
      !metricNames.has(metric.name) ||
      typeof metric.value !== "number" ||
      typeof metric.page !== "string"
    ) {
      return NextResponse.json({ error: "Invalid web-vitals payload" }, { status: 400 });
    }

    console.info("[web-vitals]", {
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      id: metric.id,
      page: metric.page,
    });

    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }
}
