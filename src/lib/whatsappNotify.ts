/**
 * Server-side WhatsApp sender (Meta WhatsApp Cloud API).
 * Used to confirm to the customer that their purchase request was received.
 * Never import this from a client component.
 */

const API_VERSION = () => process.env.WHATSAPP_API_VERSION || "v25.0";

export type WaResult =
  | { ok: true; messageId?: string }
  | { ok: false; error: string; code?: number };

/** Customer phones are stored as 10 digits; WhatsApp wants country code + number. */
export function toWaNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

const HINTS: Record<number, string> = {
  131047:
    "The customer has not messaged you in the last 24 hours, so WhatsApp only allows an approved message template. Check that the approved template named in WHATSAPP_REQUEST_TEMPLATE_NAME exists and is active.",
  131030:
    "This number is not in the allowed recipient list of your Meta app (test mode). Add it under API Setup → To, or move the app to production.",
  190: "The WhatsApp access token has expired or is invalid. Generate a new token and update WHATSAPP_ACCESS_TOKEN.",
};

async function post(payload: Record<string, unknown>): Promise<WaResult> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) {
    return {
      ok: false,
      error: "WhatsApp is not configured (WHATSAPP_ACCESS_TOKEN / WHATSAPP_PHONE_NUMBER_ID).",
    };
  }
  try {
    const res = await fetch(
      `https://graph.facebook.com/${API_VERSION()}/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          recipient_type: "individual",
          ...payload,
        }),
        signal: AbortSignal.timeout(8_000),
      }
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const code: number | undefined = data?.error?.code;
      const message: string =
        data?.error?.message ?? `WhatsApp API returned HTTP ${res.status}`;
      console.error("WhatsApp send failed:", res.status, JSON.stringify(data?.error ?? data));
      return { ok: false, error: (code && HINTS[code]) || message, code };
    }
    return { ok: true, messageId: data?.messages?.[0]?.id };
  } catch (e) {
    console.error("WhatsApp send error:", e);
    return { ok: false, error: "Could not reach the WhatsApp API." };
  }
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Approved Meta template (Utility) used for the "request received" message. */
const DEFAULT_REQUEST_TEMPLATE = "request_received";

/** Template variables must be single-line, with no tabs or runs of 4+ spaces, or Meta rejects the send. */
const tplParam = (v: string) => v.replace(/\s+/g, " ").trim().slice(0, 200) || "-";

export type RequestReceivedInfo = {
  customerName: string;
  customerPhone: string;
  suitName: string;
  option?: string;
  price: number;
};

/**
 * Sent right after a customer submits "Request to Purchase".
 * - Sends the approved template `request_received` (override with WHATSAPP_REQUEST_TEMPLATE_NAME),
 *   which is required for customers who haven't messaged you in the last 24 hours. Body variables:
 *   {{1}} customer name, {{2}} suit name (+ option), {{3}} listed price.
 * - If the template env var is explicitly set to "-", a plain text message is sent instead
 *   (only delivered inside the 24h window).
 */
export function sendRequestReceivedMessage(r: RequestReceivedInfo): Promise<WaResult> {
  const suit = r.option ? `${r.suitName} (${r.option})` : r.suitName;
  const to = toWaNumber(r.customerPhone);
  const configured = process.env.WHATSAPP_REQUEST_TEMPLATE_NAME?.trim();
  const template = configured === "-" ? "" : configured || DEFAULT_REQUEST_TEMPLATE;

  if (template) {
    return post({
      to,
      type: "template",
      template: {
        name: template,
        language: { code: process.env.WHATSAPP_REQUEST_TEMPLATE_LANG || "en" },
        components: [
          {
            type: "body",
            parameters: [r.customerName, suit, inr(r.price)].map((text) => ({
              type: "text",
              text: tplParam(text),
            })),
          },
        ],
      },
    });
  }

  return post({
    to,
    type: "text",
    text: {
      preview_url: false,
      body: [
        `Namaste ${r.customerName}! 🙏`,
        "",
        `We have received your purchase request for *${suit}* at Silai Studio ✅`,
        `Listed price: ${inr(r.price)}`,
        "",
        "Our team will review it and call you shortly to confirm the price and arrange payment. No online payment is needed. 🧵",
      ].join("\n"),
    },
  });
}
