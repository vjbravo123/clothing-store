export const WHATSAPP_NUMBER = "918920127324";
export const DISPLAY_PHONE = "+91 89201 27324";

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function buildGeneralWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildSuitOrderWhatsAppUrl(
  suit: {
    name: string;
    category: string;
    fabric?: string;
    price: number;
    discountPrice?: number;
  },
  option?: string
): string {
  const finalPrice = suit.discountPrice ?? suit.price;
  const parts = [
    "Namaste Silai Studio! I would like to buy this suit:",
    `• Suit: ${suit.name} (${suit.category})`,
    suit.fabric ? `• Fabric: ${suit.fabric}` : "",
    `• Price: ${formatINR(finalPrice)}${
      suit.discountPrice && suit.discountPrice < suit.price
        ? ` (MRP ${formatINR(suit.price)})`
        : ""
    }`,
    option ? `• Option / Size: ${option}` : "",
    "Please share availability and payment/delivery details.",
  ].filter(Boolean);

  return buildGeneralWhatsAppUrl(parts.join("\n"));
}
