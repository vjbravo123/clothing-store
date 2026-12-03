"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import WhatsAppIcon from "@/components/svg/WhatsAppIcon";
import { buildSuitOrderWhatsAppUrl, formatINR } from "@/lib/whatsapp";
import type { Suit } from "../suitsSlice";
import { Eye, Images, Sparkles } from "lucide-react";

export default function SuitCard({
  suit,
  onQuickView,
}: {
  suit: Suit;
  onQuickView?: (suit: Suit) => void;
}) {
  const off = suit.discountPrice
    ? Math.round(100 - (suit.discountPrice / suit.price) * 100)
    : 0;
  const finalPrice = suit.discountPrice ?? suit.price;
  const detailHref = `/suits/${suit._id}`;
  const whatsappUrl = buildSuitOrderWhatsAppUrl(suit);
  const photos = Array.from(new Set((suit.images ?? []).filter(Boolean)));
  const secondImage = photos.find((u) => u !== suit.image);

  return (
    <Card className="group relative flex flex-col overflow-hidden rounded-2xl border border-amber-200/90 bg-[#fffdf7] py-0 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300 hover:shadow-xl hover:shadow-rose-950/10">
      {off > 0 && (
        <span className="pointer-events-none absolute left-2 top-2 z-10 inline-flex items-center gap-1 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold tracking-wide text-rose-950 shadow-sm sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">
          <Sparkles className="size-2.5 sm:size-3" aria-hidden="true" />
          {off}% OFF
        </span>
      )}

      {/* Suit Illustration / Image links to Suit Details */}
      <div className="relative aspect-[4/4.3] overflow-hidden bg-gradient-to-b from-amber-50 to-rose-50/70">
        <Link
          href={detailHref}
          aria-label={`View details for ${suit.name}`}
          className="block h-full w-full focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-rose-900"
        >
          {suit.image && (
            <Image
              src={suit.image}
              alt={suit.name}
              width={400}
              height={460}
              unoptimized
              className={`h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-105 ${
                secondImage ? "md:group-hover:opacity-0" : ""
              }`}
            />
          )}
          {secondImage && (
            <Image
              src={secondImage}
              alt=""
              aria-hidden="true"
              width={400}
              height={460}
              unoptimized
              className="absolute inset-0 hidden h-full w-full object-cover opacity-0 transition-all duration-500 ease-out group-hover:scale-105 md:block md:group-hover:opacity-100"
            />
          )}
        </Link>

        {photos.length > 1 && (
          <span className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-rose-950/75 px-2 py-0.5 text-[10px] font-semibold text-amber-50 backdrop-blur-sm sm:bottom-3 sm:left-3 sm:text-[11px]">
            <Images className="size-3" aria-hidden="true" />
            {photos.length}
          </span>
        )}

        {/* Quick View Action (Desktop hover + Mobile compact button) */}
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(suit)}
            className="absolute bottom-2 right-2 inline-flex min-h-8 items-center gap-1 rounded-full border border-amber-200 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-rose-950 shadow-md backdrop-blur-sm transition-all hover:bg-rose-900 hover:text-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 sm:bottom-3 sm:right-3 sm:min-h-9 sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-xs md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100"
            aria-label={`Quick view ${suit.name}`}
          >
            <Eye className="size-3 sm:size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Quick view</span>
          </button>
        )}
      </div>

      {/* Card Body */}
      <CardContent className="flex flex-1 flex-col justify-between space-y-2.5 p-3 sm:space-y-3 sm:p-4">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-1.5">
            <p className="truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-rose-700 sm:text-[11px] sm:tracking-[0.16em]">
              {suit.category}
            </p>
            {suit.inStock !== false && (
              <span className="hidden text-[11px] font-medium text-emerald-700 sm:inline">
                In Stock
              </span>
            )}
          </div>
          <h3 className="font-display line-clamp-2 text-base font-bold leading-snug text-rose-950 sm:text-xl">
            <Link
              href={detailHref}
              className="transition-colors hover:text-rose-800 focus-visible:outline-2 focus-visible:outline-rose-900"
            >
              {suit.name}
            </Link>
          </h3>
          {suit.fabric && (
            <p className="line-clamp-1 text-[11px] font-medium text-[#6b4c53] sm:text-xs">
              {suit.fabric}
            </p>
          )}
        </div>

        <div className="space-y-2.5 border-t border-amber-100 pt-2.5 sm:space-y-3 sm:pt-3">
          <div className="flex flex-wrap items-baseline gap-1.5 sm:gap-2">
            <span className="text-base font-bold text-rose-900 sm:text-lg">
              {formatINR(finalPrice)}
            </span>
            {off > 0 && (
              <span className="text-xs text-[#8a6d73] line-through sm:text-sm">
                {formatINR(suit.price)}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1.5 min-[440px]:flex-row min-[440px]:items-center sm:gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <WhatsAppIcon className="size-3.5" />
              Buy Now
            </a>
            <Link
              href={detailHref}
              className="inline-flex min-h-9 items-center justify-center rounded-full border border-amber-300 bg-amber-50/80 px-3 py-1.5 text-xs font-semibold text-rose-950 transition hover:border-rose-800 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 min-[440px]:min-h-10"
            >
              Details
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
