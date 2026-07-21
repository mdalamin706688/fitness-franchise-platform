import { NextResponse } from "next/server";
import { getCacheStats, probeMindbodyConnection } from "@/lib/mindbody";

export async function GET() {
  const probe = await probeMindbodyConnection();
  return NextResponse.json({
    ...probe,
    stats: getCacheStats(),
    note: "Sandbox site ID -99. Credentials live only in .env.local (gitignored).",
  });
}
