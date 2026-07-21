import { NextRequest, NextResponse } from "next/server";

/** Chatbot lead capture → franchise or member ops queue */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.message) {
    return NextResponse.json({ error: "Message required" }, { status: 400 });
  }

  const intent =
    /franchise|territory|own a studio/i.test(body.message)
      ? "franchise"
      : /intro|offer|price|membership/i.test(body.message)
        ? "membership"
        : "general";

  const lead = {
    channel: "ai_chatbot",
    intent,
    message: body.message,
    email: body.email || null,
    attribution: body.attribution || {},
    receivedAt: new Date().toISOString(),
  };

  console.info("[chatbot lead]", JSON.stringify(lead));

  if (intent === "franchise" && process.env.GHL_WEBHOOK_URL) {
    try {
      await fetch(process.env.GHL_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, type: "franchise_chat_lead" }),
      });
    } catch (err) {
      console.error("[chatbot GHL]", err);
    }
  }

  return NextResponse.json({
    ok: true,
    intent,
    reply:
      intent === "franchise"
        ? "Logged as a franchise lead — our development team will follow up. You can also complete the Franchise form for faster routing."
        : intent === "membership"
          ? "I can help with intro offers and membership. Pick a studio on Locations or claim Intro Offer — UTMs pass into Mindbody."
          : "Thanks — I’ve logged that for HQ. Browse Locations, Membership, or Franchise for next steps.",
  });
}
