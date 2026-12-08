"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  fetchSuits,
  selectVisibleSuits,
  setCategory,
  setSort,
  type Suit,
} from "@/features/suits/suitsSlice";
import SuitCard from "./SuitCard";
import CategoryFilter from "./CategoryFilter";
import WhatsAppIcon from "@/components/svg/WhatsAppIcon";
import { buildSuitOrderWhatsAppUrl, formatINR } from "@/lib/whatsapp";
import { CheckCircle2, RefreshCw, Sparkles, X } from "lucide-react";

export default function SuitGrid() {
  const d = useAppDispatch();
  const status = useAppSelector((s) => s.suits.status);
  const suits = useAppSelector(selectVisibleSuits);
  const [selectedSuit, setSelectedSuit] = useState<Suit | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Fetch once per session: coming back from a suit page reuses the cached list
  // (and the selected category/sort) instead of reloading it.
  useEffect(() => {
    if (status === "idle") d(fetchSuits());
  }, [d, status]);

  const openQuickView = (suit: Suit) => {
    setSelectedSuit(suit);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeQuickView = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  };

  // Progressive enhancement fallback for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      dialog.returnValue = "";
      setSelectedSuit(null);
    };
    dialog.addEventListener("close", onClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", onClose);
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const selectedOff = selectedSuit?.discountPrice
    ? Math.round(100 - (selectedSuit.discountPrice / selectedSuit.price) * 100)
    : 0;

  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="mx-auto max-w-7xl scroll-mt-24 py-12 sm:py-16"
    >
      <div className="px-4 pb-6 text-center sm:px-6 sm:pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
          Curated Festive Wardrobe
        </p>
        <h2
          id="collection-heading"
          className="font-display mt-2 text-4xl font-semibold text-rose-950 sm:text-5xl"
        >
          Signature Indian Suits
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#6b4c53] sm:text-base">
          Handpicked boutique ensembles ready to order — inspect every detail or
          buy directly via WhatsApp.
        </p>
      </div>

      <CategoryFilter />

      {status === "error" && (
        <div className="mx-6 mb-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-rose-200 bg-rose-50/70 p-8 text-center">
          <p className="font-medium text-rose-900">
            Could not load our suit collection right now.
          </p>
          <button
            type="button"
            onClick={() => d(fetchSuits())}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-rose-900 px-5 py-2 text-sm font-semibold text-amber-50 hover:bg-rose-800"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            Try again
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 px-3 pb-12 sm:gap-5 sm:px-6 sm:pb-14 md:grid-cols-3 xl:grid-cols-4">
        {status === "loading" || status === "idle"
          ? Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col overflow-hidden rounded-2xl border border-amber-200/70 bg-white/70"
              >
                <div className="aspect-[4/5] animate-pulse bg-amber-100/80" />
                <div className="space-y-2.5 p-3 sm:space-y-3 sm:p-4">
                  <div className="h-3 w-16 animate-pulse rounded bg-amber-100" />
                  <div className="h-4 w-4/5 animate-pulse rounded bg-amber-100 sm:h-5" />
                  <div className="h-3 w-3/5 animate-pulse rounded bg-amber-100" />
                  <div className="h-5 w-20 animate-pulse rounded bg-amber-100" />
                </div>
              </div>
            ))
          : suits.map((s) => (
              <SuitCard key={s._id} suit={s} onQuickView={openQuickView} />
            ))}
      </div>

      {status === "done" && suits.length === 0 && (
        <div className="mx-6 mb-14 rounded-2xl border border-amber-200 bg-white/80 p-10 text-center">
          <p className="font-display text-2xl font-semibold text-rose-950">
            No suits match this filter yet
          </p>
          <p className="mt-1 text-sm text-[#6b4c53]">
            Explore our full festive collection or book custom stitching with
            your own fabric.
          </p>
          <button
            type="button"
            onClick={() => {
              d(setCategory("All"));
              d(setSort("default"));
            }}
            className="mt-4 inline-flex min-h-10 items-center rounded-full bg-rose-900 px-5 py-2 text-sm font-semibold text-amber-50 hover:bg-rose-800"
          >
            Show all suits
          </button>
        </div>
      )}

      {/* Native Top-Layer Quick View Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="quick-view-title"
        className="boutique-modal m-auto max-h-[90dvh] w-[min(46rem,calc(100vw-1.5rem))] overflow-y-auto rounded-3xl border border-amber-300 bg-[#fffdf7] p-0 text-[#29161b] shadow-2xl"
      >
        {selectedSuit && (
          <div className="grid sm:grid-cols-2">
            <div className="relative bg-gradient-to-b from-amber-50 to-rose-50">
              {selectedOff > 0 && (
                <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-rose-950 shadow">
                  <Sparkles className="size-3" aria-hidden="true" />
                  {selectedOff}% OFF
                </span>
              )}
              {selectedSuit.image && (
                <Image
                  src={selectedSuit.image}
                  alt={selectedSuit.name}
                  width={400}
                  height={460}
                  unoptimized
                  className="h-56 w-full object-cover sm:h-full"
                />
              )}
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-block rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rose-900">
                    {selectedSuit.category}
                  </span>
                  <button
                    type="button"
                    onClick={closeQuickView}
                    aria-label="Close quick view"
                    autoFocus
                    className="inline-flex size-9 items-center justify-center rounded-full border border-amber-200 bg-white text-rose-950 transition hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-rose-900"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>

                <h1
                  id="quick-view-title"
                  className="font-display mt-3 text-2xl font-bold leading-tight text-rose-950 sm:text-3xl"
                >
                  {selectedSuit.name}
                </h1>

                {selectedSuit.fabric && (
                  <p className="mt-1.5 text-sm font-semibold text-amber-800">
                    Fabric: {selectedSuit.fabric}
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-[#5c3d44]">
                  {selectedSuit.description ||
                    "Handcrafted boutique ensemble crafted with rich traditional weave, delicate border finishing, and matching dupatta."}
                </p>

                <div className="mt-5 flex flex-wrap items-baseline gap-2.5 rounded-xl bg-amber-50/90 p-3.5 ring-1 ring-amber-200/80">
                  <span className="text-2xl font-bold text-rose-900">
                    {formatINR(
                      selectedSuit.discountPrice ?? selectedSuit.price
                    )}
                  </span>
                  {selectedOff > 0 && (
                    <>
                      <span className="text-sm text-[#8a6d73] line-through">
                        {formatINR(selectedSuit.price)}
                      </span>
                      <span className="ml-auto text-xs font-semibold text-emerald-700">
                        Save{" "}
                        {formatINR(
                          selectedSuit.price -
                            (selectedSuit.discountPrice ?? selectedSuit.price)
                        )}
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                  <span>
                    In stock — instant order &amp; delivery details on WhatsApp
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={buildSuitOrderWhatsAppUrl(selectedSuit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-emerald-500"
                >
                  <WhatsAppIcon className="size-4" />
                  Buy Now on WhatsApp
                </a>
                <Link
                  href={`/suits/${selectedSuit._id}`}
                  onClick={closeQuickView}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-amber-300 bg-amber-50/90 px-5 py-2.5 text-sm font-semibold text-rose-950 transition hover:border-rose-800 hover:bg-rose-50"
                >
                  View Full Suit Details →
                </Link>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
