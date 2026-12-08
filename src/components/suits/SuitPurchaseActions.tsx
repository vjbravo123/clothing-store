"use client";

import { useState } from "react";
import WhatsAppIcon from "@/components/svg/WhatsAppIcon";
import { buildSuitOrderWhatsAppUrl } from "@/lib/whatsapp";
import type { Suit } from "@/features/suits/suitsSlice";
import PurchaseRequestButton from "./PurchaseRequestButton";
import { ShieldCheck, Sparkles, Truck } from "lucide-react";

const PURCHASE_OPTIONS = [
  "Unstitched Suit Set",
  "Ready-to-Wear (S)",
  "Ready-to-Wear (M)",
  "Ready-to-Wear (L)",
  "Ready-to-Wear (XL)",
];

export default function SuitPurchaseActions({
  suit,
}: {
  suit: Pick<
    Suit,
    "_id" | "name" | "category" | "fabric" | "price" | "discountPrice" | "inStock"
  >;
}) {
  const [selectedOption, setSelectedOption] = useState(PURCHASE_OPTIONS[0]);
  const whatsappUrl = buildSuitOrderWhatsAppUrl(suit, selectedOption);
  const inStock = suit.inStock !== false;

  return (
    <div className="space-y-5">
      {/* Size / Format Selection */}
      <fieldset className="space-y-2.5">
        <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-900">
          Select Format or Size
        </legend>
        <div className="flex flex-wrap gap-2">
          {PURCHASE_OPTIONS.map((opt) => {
            const active = selectedOption === opt;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedOption(opt)}
                className={`min-h-10 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 ${
                  active
                    ? "border-rose-900 bg-rose-900 text-amber-50 shadow-sm"
                    : "border-amber-300 bg-white text-rose-950 hover:border-rose-800 hover:bg-rose-50"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Primary Buy Now on WhatsApp CTA */}
      <div className="space-y-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-emerald-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-950/15 transition-all hover:bg-emerald-500 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 active:translate-y-px"
        >
          <WhatsAppIcon className="size-5" />
          Buy Now on WhatsApp
        </a>
        <p className="text-center text-xs text-[#6b4c53]">
          Instant order confirmation &amp; payment details via WhatsApp (
          +91 89201 27324 )
        </p>
        <PurchaseRequestButton
          suitId={suit._id}
          suitName={suit.name}
          option={selectedOption}
        />
        <p className="text-center text-xs text-[#6b4c53]">
          Share your details and we&apos;ll call you to confirm the price. Pay
          in person — no online payment.
        </p>
      </div>

      {/* Boutique Trust Guarantees */}
      <div className="grid gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-xs text-[#5c3d44] sm:grid-cols-3">
        <div className="flex items-center gap-2">
          <ShieldCheck
            className="size-4 shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          <span>{inStock ? "In stock & inspected" : "Made to order"}</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkles
            className="size-4 shrink-0 text-amber-600"
            aria-hidden="true"
          />
          <span>Authentic boutique weave</span>
        </div>
        <div className="flex items-center gap-2">
          <Truck className="size-4 shrink-0 text-rose-800" aria-hidden="true" />
          <span>Pan-India dispatch</span>
        </div>
      </div>
    </div>
  );
}
