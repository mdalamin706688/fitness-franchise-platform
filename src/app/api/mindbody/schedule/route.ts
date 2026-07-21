import { NextRequest, NextResponse } from "next/server";
import { getCacheStats, getLocationSchedule } from "@/lib/mindbody";
import { getLocationBySlug } from "@/lib/locations";

export async function GET(req: NextRequest) {
  const location = req.nextUrl.searchParams.get("location");
  if (!location) {
    return NextResponse.json({ error: "Missing location" }, { status: 400 });
  }
  if (!getLocationBySlug(location)) {
    return NextResponse.json({ error: "Unknown location" }, { status: 404 });
  }

  try {
    const result = await getLocationSchedule(location);
    return NextResponse.json(
      { ...result, stats: getCacheStats() },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=240",
        },
      }
    );
  } catch {
    return NextResponse.json({ error: "Upstream unavailable" }, { status: 503 });
  }
}
