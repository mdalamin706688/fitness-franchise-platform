"use client";

import { useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getUtmAttribution, trackEvent } from "@/lib/analytics";
import { withBasePath } from "@/lib/schedule-client";

const QUICK = [
  "Find a studio near me",
  "What's the intro offer?",
  "Franchise opportunities",
  "How does membership work?",
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: "bot" | "user"; text: string }>>([
    {
      role: "bot",
      text: "Hi — I’m the ISI® assistant. Ask about studios, intro offers, membership, or franchise. Hot leads route to HQ.",
    },
  ]);

  async function reply(text: string) {
    setMessages((m) => [...m, { role: "user", text }]);
    setBusy(true);
    try {
      const res = await fetch(withBasePath("/api/leads/chat"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, attribution: getUtmAttribution() }),
      });
      const json = res.ok
        ? await res.json()
        : {
            intent: /franchise/i.test(text) ? "franchise" : "general",
            reply:
              "Thanks — I’ve logged that for HQ. Browse Locations, Membership, or Franchise for next steps.",
          };
      setMessages((m) => [...m, { role: "bot", text: json.reply || "Logged — HQ will follow up." }]);
      if (json.intent === "franchise") {
        trackEvent("generate_lead", { lead_type: "chat_franchise" });
      }
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "bot",
          text: "Thanks — logged for HQ. Try Locations, Intro Offer, or Franchise.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          className="w-[min(380px,calc(100vw-2rem))] overflow-hidden border border-[var(--line)] bg-[var(--bg-elevated)] shadow-2xl"
          role="dialog"
          aria-label="ISI assistant chat"
        >
          <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--bg-soft)] px-4 py-3">
            <div>
              <p className="text-[12px] uppercase tracking-[0.16em] text-[var(--accent)]">ISI® Assist</p>
              <p className="text-sm text-[var(--muted)]">Lead routing · studio help</p>
            </div>
            <button
              type="button"
              className="focus-ring p-1 text-[var(--muted)] hover:text-[var(--text)]"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
            >
              <X size={18} />
            </button>
          </div>

          <div className="flex max-h-[340px] flex-col gap-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "bot"
                    ? "max-w-[90%] self-start bg-[var(--bg-soft)] px-3 py-2 text-sm text-[var(--text)]"
                    : "max-w-[90%] self-end bg-[var(--accent)] px-3 py-2 text-sm text-[var(--accent-ink)]"
                }
              >
                {m.text}
              </div>
            ))}
            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={busy}
                  className="focus-ring border border-[var(--line)] px-2.5 py-1 text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-50"
                  onClick={() => reply(q)}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form
            className="flex gap-2 border-t border-[var(--line)] p-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (!input.trim() || busy) return;
              const t = input.trim();
              setInput("");
              reply(t);
            }}
          >
            <label className="sr-only" htmlFor="chat-input">
              Message
            </label>
            <input
              id="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question…"
              className="focus-ring flex-1 bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--muted)] border border-[var(--line)]"
            />
            <Button type="submit" aria-label="Send message" className="!px-3 !py-2" disabled={busy}>
              <Send size={16} />
            </Button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="focus-ring flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-lg hover:brightness-110"
        aria-label={open ? "Close assistant" : "Open assistant"}
        onClick={() => setOpen((v) => !v)}
      >
        <MessageCircle size={22} />
      </button>
    </div>
  );
}
