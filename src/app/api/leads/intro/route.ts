import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.email || !body?.location) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const checkout = {
    provider: "mindbody",
    offerType: "intro",
    locationSlug: body.location,
    contact: {
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
    },
    attribution: {
      utm_source: body.utm_source,
      utm_medium: body.utm_medium,
      utm_campaign: body.utm_campaign,
      utm_term: body.utm_term,
      utm_content: body.utm_content,
      tier: body.tier || null,
    },
    esp: {
      subscribed: true,
      list: process.env.ESP_LIST_ID || "intro_offer_nurture",
      provider: process.env.ESP_PROVIDER || "klaviyo",
    },
    checkoutUrl: `/schedule?location=${encodeURIComponent(body.location)}&intro=1`,
  };

  // Optional ESP webhook
  const espUrl = process.env.ESP_WEBHOOK_URL?.trim();
  if (espUrl) {
    try {
      await fetch(espUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: body.email,
          list: checkout.esp.list,
          tags: ["intro_offer", body.location],
          attribution: checkout.attribution,
        }),
      });
    } catch (err) {
      console.error("[ESP]", err);
    }
  } else {
    console.info("[Mindbody intro + ESP]", JSON.stringify(checkout));
  }

  return NextResponse.json({
    ok: true,
    message: `Intro offer reserved for ${body.email}. Next step: book your first sessions at ${body.location}.`,
    checkout,
  });
}
