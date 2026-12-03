"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function SuitGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = images.length;
  if (count === 0) return null;

  const go = (i: number) => setIndex((i + count) % count);

  return (
    <div
      className="w-full max-w-md space-y-3"
      role="group"
      aria-roledescription="carousel"
      aria-label={`${alt} photos`}
      tabIndex={count > 1 ? 0 : undefined}
      onKeyDown={(e) => {
        if (count < 2) return;
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
    >
      {/* Main image: all slides stacked, active one fades in */}
      <div
        className="relative aspect-[4/4.6] overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-md shadow-rose-950/10"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null || count < 2) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${alt} – photo ${i + 1} of ${count}`}
            width={500}
            height={575}
            unoptimized
            priority={i === 0}
            aria-hidden={i !== index}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />
        ))}

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-amber-200 bg-white/90 text-rose-950 shadow backdrop-blur-sm transition hover:bg-rose-900 hover:text-amber-50 focus-visible:outline-2 focus-visible:outline-rose-900"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-amber-200 bg-white/90 text-rose-950 shadow backdrop-blur-sm transition hover:bg-rose-900 hover:text-amber-50 focus-visible:outline-2 focus-visible:outline-rose-900"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              className="absolute bottom-2 right-2 rounded-full bg-rose-950/75 px-2.5 py-0.5 text-[11px] font-semibold text-amber-50"
            >
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {count > 1 && (
        <div className="flex justify-center gap-2.5">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              className={`relative size-16 overflow-hidden rounded-xl border-2 bg-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 sm:size-[4.5rem] ${
                i === index
                  ? "border-rose-900 shadow-md ring-2 ring-amber-300/70"
                  : "border-amber-200 opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt=""
                width={96}
                height={96}
                unoptimized
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
