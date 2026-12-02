"use client";

import { useEffect, useState } from "react";

export default function BoutiquePreloader() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const exitDelay = reduced ? 350 : 1650;
    const unmountDelay = reduced ? 650 : 2300;

    const t1 = window.setTimeout(() => setPhase("exiting"), exitDelay);
    const t2 = window.setTimeout(() => setPhase("done"), unmountDelay);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Silai Studio"
      className={`fixed inset-0 z-50 flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#3d0414] via-[#6e0c28] to-[#3d0414] px-6 text-amber-50 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting
          ? "pointer-events-none -translate-y-full opacity-0 motion-reduce:translate-y-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      {/* Golden Ambient Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(245,158,11,0.22),transparent_60%)]"
        aria-hidden="true"
      />

      {/* Subtle Corner Zari Filigree */}
      <div
        className="pointer-events-none absolute inset-4 rounded-3xl border border-amber-400/20 sm:inset-6"
        aria-hidden="true"
      />

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={() => setPhase("done")}
        className="absolute right-6 top-6 z-10 inline-flex min-h-10 items-center rounded-full border border-amber-300/30 bg-rose-950/60 px-4 py-1.5 text-xs font-medium tracking-wider text-amber-200 backdrop-blur-sm transition hover:border-amber-300 hover:text-amber-50 focus-visible:outline-2 focus-visible:outline-amber-300 sm:right-8 sm:top-8"
      >
        Skip →
      </button>

      {/* Centerpiece Animated Mandala & Embroidery Crest SVG */}
      <div className="relative flex flex-col items-center text-center">
        <svg
          viewBox="0 0 260 260"
          className="size-44 sm:size-56"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="preloaderGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <radialGradient id="crestGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="130" cy="130" r="118" fill="url(#crestGlow)" />

          {/* Slowly Rotating 16-Petal Rangoli Mandala Ring */}
          <g className="animate-mandala-spin">
            <circle
              cx="130"
              cy="130"
              r="112"
              fill="none"
              stroke="#fbbf24"
              strokeOpacity="0.4"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            {Array.from({ length: 16 }).map((_, i) => (
              <g key={i} transform={`translate(130 130) rotate(${i * 22.5})`}>
                <path
                  d="M 0 -106 Q 6 -116 0 -123 Q -6 -116 0 -106 Z"
                  fill={i % 2 === 0 ? "#fbbf24" : "#fda4af"}
                  fillOpacity="0.65"
                />
              </g>
            ))}
          </g>

          {/* Animated Zari Embroidery Hoop Drawing Itself */}
          <circle
            cx="130"
            cy="130"
            r="88"
            fill="none"
            stroke="#fbbf24"
            strokeOpacity="0.2"
            strokeWidth="3"
          />
          <circle
            cx="130"
            cy="130"
            r="88"
            fill="none"
            stroke="url(#preloaderGold)"
            strokeWidth="3.2"
            strokeLinecap="round"
            transform="rotate(-90 130 130)"
            className="animate-zari-circle"
          />

          {/* Inner Boutique Crest: Golden Spool, Crossed Needle & Swinging Kurta */}
          <g transform="translate(130 130)">
            {/* Delicate Inner Lotus Frame */}
            <circle
              r="72"
              fill="#4c0519"
              fillOpacity="0.72"
              stroke="#fde68a"
              strokeOpacity="0.3"
              strokeWidth="1"
            />

            {/* Embroidered Kurta Silhouette */}
            <g className="animate-gentle-sway">
              <path
                d="M-24 -28 L-8 -33 Q0 -23 8 -33 L24 -28 L20 0 L34 38 Q0 46 -34 38 L-20 0 Z"
                fill="#9f1239"
                stroke="#fbbf24"
                strokeWidth="1.6"
              />
              <path
                d="M-8 -33 Q0 -21 8 -33 L5 -10 L0 -5 L-5 -10 Z"
                fill="#4c0519"
                stroke="#fde68a"
                strokeWidth="1.4"
              />
              <path
                d="M-32 33 Q0 41 32 33"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2.5"
              />
            </g>

            {/* Crossed Golden Needle */}
            <path
              d="M-40 34 L38 -36"
              stroke="#fef3c7"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="34" cy="-32" r="2.2" fill="#f59e0b" />

            {/* Twinkling Sparkles */}
            {[
              { x: -46, y: -30, d: "0s" },
              { x: 48, y: 26, d: "0.4s" },
              { x: 0, y: -54, d: "0.8s" },
            ].map((sp, i) => (
              <path
                key={i}
                d="M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7 Z"
                transform={`translate(${sp.x}, ${sp.y})`}
                fill="#fde68a"
                className="animate-sparkle"
                style={{ animationDelay: sp.d }}
              />
            ))}
          </g>
        </svg>

        {/* Boutique Wordmark */}
        <div className="animate-wordmark-rise mt-3 space-y-2">
          <p className="font-display text-4xl font-bold tracking-[0.06em] text-amber-50 sm:text-5xl">
            Silai Studio
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-amber-300/95 sm:text-xs">
            Handcrafted Indian Suits &amp; Tailoring
          </p>
        </div>

        {/* Stitched Thread Progress Indicator */}
        <div className="mt-7 w-48 space-y-2 sm:w-56">
          <div className="h-1 w-full overflow-hidden rounded-full bg-rose-950/90 ring-1 ring-amber-400/25">
            <div className="animate-preloader-bar h-full w-full rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-rose-300" />
          </div>
          <p className="text-[11px] tracking-wide text-amber-200/75">
            Unfolding festive elegance…
          </p>
        </div>
      </div>
    </div>
  );
}
