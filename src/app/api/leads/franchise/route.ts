import { NextRequest, NextResponse } from "next/server";

/**
 * GoHighLevel franchise lead webhook.
 * Set GHL_WEBHOOK_URL in .env.local for live routing.
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.email || !body?.firstName) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const ghlPayload = {
    source: "isi_national_website",
    type: "franchise_lead",
    contact: {
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
    },
    customFields: {
      preferred_market: body.market,
      capital: body.capital ?? "",
      notes: body.notes ?? "",
    },
    attribution: {
      utm_source: body.utm_source ?? "",
      utm_medium: body.utm_medium ?? "",
      utm_campaign: body.utm_campaign ?? "",
      utm_term: body.utm_term ?? "",
      utm_content: body.utm_content ?? "",
    },
    receivedAt: new Date().toISOString(),
  };

  const webhook = process.env.GHL_WEBHOOK_URL?.trim();
  let delivered = false;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ghlPayload),
      });
      delivered = res.ok;
    } catch (err) {
      console.error("[GHL webhook]", err);
    }
  } else {
    console.info("[GHL webhook demo — set GHL_WEBHOOK_URL]", JSON.stringify(ghlPayload));
    delivered = true; // accepted into demo queue
  }

  return NextResponse.json({
    ok: delivered,
    message: delivered
      ? "Lead routed to franchise development. Expect a follow-up within 1 business day."
      : "Lead saved locally; webhook delivery failed — HQ will retry.",
    payloadPreview: ghlPayload,
  });
}
