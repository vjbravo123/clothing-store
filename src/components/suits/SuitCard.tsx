"use client";

import Link from "next/link";
import Image from "next/image";
import WhatsAppIcon from "@/components/svg/WhatsAppIcon";
import { buildSuitOrderWhatsAppUrl, formatINR } from "@/lib/whatsapp";
import type { Suit } from "@/features/suits/suitsSlice";
import { ArrowUpRight, Eye, Images, Scissors } from "lucide-react";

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
  const inStock = suit.inStock !== false;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-[#fffdf7] p-1.5 shadow-[0_1px_2px_rgba(76,5,25,0.06),0_8px_24px_-12px_rgba(76,5,25,0.18)] ring-1 ring-amber-300/60 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_2px_4px_rgba(76,5,25,0.06),0_24px_40px_-16px_rgba(76,5,25,0.32)] hover:ring-amber-400/80 sm:rounded-3xl sm:p-2">
      {/* Image frame */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-[0.9rem] bg-gradient-to-b from-amber-50 to-rose-50 sm:rounded-[1.15rem]">
        <Link
          href={detailHref}
          aria-label={`View details for ${suit.name}`}
          className="block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-rose-900"
        >
          {suit.image && (
            <Image
              src={suit.image}
              alt={suit.name}
              width={400}
              height={500}
              unoptimized
              className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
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
              height={500}
              unoptimized
              className="absolute inset-0 hidden h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 md:block md:group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Soft gradient so overlays stay legible on any image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-rose-950/35 to-transparent"
        />

        {/* Discount ribbon */}
        {off > 0 && (
          <span className="pointer-events-none absolute left-0 top-3 z-10 rounded-r-full bg-gradient-to-r from-rose-900 to-rose-700 py-1 pl-2.5 pr-3 text-[10px] font-bold uppercase tracking-wider text-amber-50 shadow-md sm:top-4 sm:py-1.5 sm:pl-3.5 sm:pr-4 sm:text-xs">
            {off}% off
          </span>
        )}

        {/* Availability */}
        <span
          className={`pointer-events-none absolute right-2 top-2 z-10 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold shadow-sm backdrop-blur-sm sm:right-3 sm:top-3 sm:text-[11px] ${
            inStock ? "text-emerald-700" : "text-amber-800"
          }`}
        >
          {inStock ? (
            <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          ) : (
            <Scissors className="size-2.5" aria-hidden="true" />
          )}
          {inStock ? "In stock" : "Made to order"}
        </span>

        {photos.length > 1 && (
          <span className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-rose-950/70 px-2 py-0.5 text-[10px] font-semibold text-amber-50 backdrop-blur-sm sm:bottom-3 sm:left-3 sm:text-[11px]">
            <Images className="size-3" aria-hidden="true" />
            {photos.length}
          </span>
        )}

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(suit)}
            className="absolute bottom-2 right-2 inline-flex size-9 items-center justify-center gap-1.5 rounded-full bg-white/95 text-xs font-semibold text-rose-950 shadow-md backdrop-blur-sm transition-all hover:bg-rose-900 hover:text-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 sm:bottom-3 sm:right-3 sm:h-9 sm:w-auto sm:px-3.5 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100"
            aria-label={`Quick view ${suit.name}`}
          >
            <Eye className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Quick view</span>
          </button>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2.5 px-2 pb-2 pt-3 sm:gap-3 sm:px-3 sm:pb-3 sm:pt-4">
        <div className="space-y-1">
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-rose-700 sm:text-[11px] sm:tracking-[0.2em]">
            <span className="h-px w-4 bg-amber-400 sm:w-5" aria-hidden="true" />
            <span className="truncate">{suit.category}</span>
          </p>
          <h3 className="font-display line-clamp-2 min-h-[2.5em] text-[1.05rem] font-bold leading-tight text-rose-950 sm:text-[1.35rem]">
            <Link
              href={detailHref}
              className="transition-colors hover:text-rose-800 focus-visible:outline-2 focus-visible:outline-rose-900"
            >
              {suit.name}
            </Link>
          </h3>
          {suit.fabric && (
            <p className="line-clamp-1 text-[11px] font-medium text-[#7a5a62] sm:text-xs">
              {suit.fabric}
            </p>
          )}
        </div>

        {/* Price row */}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-2 gap-y-0.5 border-t border-dashed border-amber-300/80 pt-2.5 sm:pt-3">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-lg font-bold leading-none text-rose-900 sm:text-xl">
              {formatINR(finalPrice)}
            </span>
            {off > 0 && (
              <span className="text-xs text-[#8a6d73] line-through sm:text-sm">
                {formatINR(suit.price)}
              </span>
            )}
          </div>
          {off > 0 && (
            <span className="text-[10px] font-bold text-emerald-700 sm:text-xs">
              Save {formatINR(suit.price - finalPrice)}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-stretch gap-1.5 sm:gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-3 text-xs font-semibold text-white shadow-sm shadow-emerald-900/20 transition hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 active:translate-y-px sm:min-h-11 sm:text-sm"
          >
            <WhatsAppIcon className="size-4" />
            Buy Now
          </a>
          <Link
            href={detailHref}
            aria-label={`Details for ${suit.name}`}
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1 rounded-full border border-rose-900/70 bg-white px-3 text-xs font-semibold text-rose-900 transition hover:bg-rose-900 hover:text-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 active:translate-y-px sm:min-h-11 sm:px-4 sm:text-sm"
          >
            <span className="hidden min-[400px]:inline">Details</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
