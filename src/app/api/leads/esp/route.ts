import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.email) {
    return NextResponse.json({ error: "Email required" }, { status: 400 });
  }

  const payload = {
    email: body.email,
    list: process.env.ESP_LIST_ID || "national_newsletter",
    source: "site_popup",
    attribution: body.attribution || {},
    receivedAt: new Date().toISOString(),
  };

  const espUrl = process.env.ESP_WEBHOOK_URL?.trim();
  if (espUrl) {
    try {
      await fetch(espUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("[ESP popup]", err);
      return NextResponse.json({ error: "ESP unavailable" }, { status: 502 });
    }
  } else {
    console.info("[ESP popup]", JSON.stringify(payload));
  }

  return NextResponse.json({ ok: true, message: "Subscribed" });
}
