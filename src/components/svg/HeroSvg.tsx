"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export default function HeroSvg() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const threadPath =
    "M 68 258 C 168 182, 232 296, 336 226 C 425 166, 488 262, 650 118";

  return (
    <div className="relative mx-auto w-full max-w-3xl select-none">
      <svg
        viewBox="0 0 720 330"
        className="h-auto w-full overflow-visible drop-shadow-[0_18px_36px_rgba(159,18,57,0.14)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="kurtaRich" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#be123c" />
            <stop offset="52%" stopColor="#9f1239" />
            <stop offset="100%" stopColor="#6b0724" />
          </linearGradient>

          <linearGradient id="dupattaSheer" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="zariGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          <linearGradient id="woodSpool" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#92400e" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          <linearGradient id="needleSteel" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="60%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>

          <radialGradient id="mandalaGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#fb7185" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#fffbeb" stopOpacity="0" />
          </radialGradient>

          <pattern
            id="butiPattern"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="14" cy="14" r="1.5" fill="#fde68a" opacity="0.7" />
            <path
              d="M14 7 L16 11 L14 13 L12 11 Z"
              fill="#fbbf24"
              opacity="0.45"
            />
          </pattern>
        </defs>

        {/* Soft ambient halo behind garment */}
        <circle cx="360" cy="158" r="154" fill="url(#mandalaGlow)" />

        {/* Intricate Rangoli / Mandala Ring */}
        <g transform="translate(360 158)" opacity="0.55">
          <circle
            r="134"
            fill="none"
            stroke="#d97706"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            r="120"
            fill="none"
            stroke="#9f1239"
            strokeWidth="1"
            strokeDasharray="2 8"
          />
          {Array.from({ length: 16 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 22.5})`}>
              <path
                d="M 0 -134 Q 7 -144 0 -150 Q -7 -144 0 -134 Z"
                fill={i % 2 === 0 ? "#f59e0b" : "#be123c"}
                opacity="0.45"
              />
            </g>
          ))}
        </g>

        {/* Wooden Embroidery Hoop Frame */}
        <g opacity="0.35">
          <circle
            cx="360"
            cy="158"
            r="112"
            fill="none"
            stroke="#b45309"
            strokeWidth="4"
          />
          <rect
            x="350"
            y="38"
            width="20"
            height="10"
            rx="3"
            fill="#b45309"
          />
        </g>

        {/* Wooden Tailor Thread Spool on the left */}
        <g transform="translate(54, 240)" className="animate-float-slow">
          <rect x="-18" y="-22" width="36" height="6" rx="2" fill="url(#woodSpool)" />
          <rect x="-14" y="-16" width="28" height="32" rx="2" fill="#f59e0b" />
          {[-11, -6, -1, 4, 9].map((y) => (
            <line
              key={y}
              x1="-14"
              y1={y}
              x2="14"
              y2={y + 2}
              stroke="#fef3c7"
              strokeWidth="1.2"
              opacity="0.7"
            />
          ))}
          <rect x="-18" y="16" width="36" height="6" rx="2" fill="url(#woodSpool)" />
        </g>

        {/* Animated Golden Zari Thread Path */}
        <path
          d={threadPath}
          fill="none"
          stroke="#f59e0b"
          strokeOpacity="0.25"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d={threadPath}
          fill="none"
          stroke="url(#zariGold)"
          strokeWidth="2.5"
          strokeDasharray="10 7"
          strokeLinecap="round"
          className="animate-thread-dash"
        />

        {/* Brass Tailor Shears silhouette on right */}
        <g transform="translate(632, 232) rotate(-28)" opacity="0.85">
          <circle cx="-12" cy="18" r="8" fill="none" stroke="#b45309" strokeWidth="3" />
          <circle cx="12" cy="18" r="8" fill="none" stroke="#b45309" strokeWidth="3" />
          <path d="M-7 11 L8 -26 L12 -24 L-2 12 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.8" />
          <path d="M7 11 L-8 -26 L-12 -24 L2 12 Z" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="2.2" fill="#f59e0b" />
        </g>

        {/* Swaying Handcrafted Embroidered Anarkali Kurta & Dupatta */}
        <g className="animate-gentle-sway">
          <path
            d="M360 44 C360 32, 372 30, 372 40 C372 46, 360 48, 360 56"
            fill="none"
            stroke="#b45309"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M318 76 L360 55 L402 76"
            fill="none"
            stroke="#92400e"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M324 76 L278 134 L298 144 L330 105 Z"
            fill="url(#kurtaRich)"
            stroke="#fde68a"
            strokeWidth="1"
          />
          <path
            d="M396 76 L442 134 L422 144 L390 105 Z"
            fill="url(#kurtaRich)"
            stroke="#fde68a"
            strokeWidth="1"
          />
          <path d="M278 134 L298 144" stroke="#fbbf24" strokeWidth="3" />
          <path d="M442 134 L422 144" stroke="#fbbf24" strokeWidth="3" />

          <path
            d="M324 76 L342 72 Q360 88 378 72 L396 76 L390 132 L438 258 Q360 278 282 258 L330 132 Z"
            fill="url(#kurtaRich)"
            stroke="#fbbf24"
            strokeWidth="1.5"
          />

          <path
            d="M330 132 L390 132 L436 254 Q360 273 284 254 Z"
            fill="url(#butiPattern)"
          />

          <path d="M348 132 L322 261" stroke="#4c0519" strokeOpacity="0.45" strokeWidth="1.5" />
          <path d="M360 132 L360 266" stroke="#4c0519" strokeOpacity="0.45" strokeWidth="1.5" />
          <path d="M372 132 L398 261" stroke="#4c0519" strokeOpacity="0.45" strokeWidth="1.5" />

          <path
            d="M342 72 Q360 92 378 72 L374 114 L360 124 L346 114 Z"
            fill="#4c0519"
            stroke="url(#zariGold)"
            strokeWidth="2.2"
          />
          <circle cx="360" cy="96" r="2.2" fill="#fde68a" />
          <circle cx="360" cy="106" r="2.2" fill="#fde68a" />
          <circle cx="360" cy="116" r="2.2" fill="#fde68a" />

          <path
            d="M330 130 Q360 137 390 130 L391 138 Q360 145 329 138 Z"
            fill="url(#zariGold)"
          />

          <path
            d="M284 250 Q360 270 436 250 L439 260 Q360 280 281 260 Z"
            fill="url(#zariGold)"
          />
          <path
            d="M286 244 Q360 263 434 244"
            fill="none"
            stroke="#fde68a"
            strokeWidth="1.4"
            strokeDasharray="3 4"
          />

          <path
            d="M380 72 C406 96, 412 150, 444 218 L424 226 C394 166, 384 114, 366 84 Z"
            fill="url(#dupattaSheer)"
            stroke="#fef3c7"
            strokeWidth="1"
          />
          <g transform="translate(434, 222)">
            <circle cx="0" cy="4" r="3" fill="#be123c" />
            <path d="M-3 7 L0 18 L3 7 Z" fill="#f59e0b" />
          </g>
        </g>

        {/* Travelling Brass Sewing Needle along the golden thread */}
        {reducedMotion ? (
          <g transform="translate(500, 198) rotate(-32)">
            <rect x="-18" y="-2.2" width="36" height="4.4" rx="2.2" fill="url(#needleSteel)" stroke="#64748b" strokeWidth="0.6" />
            <polygon points="18,-2.2 28,0 18,2.2" fill="#e2e8f0" />
            <ellipse cx="-11" cy="0" rx="3.4" ry="1.1" fill="#9f1239" />
          </g>
        ) : (
          <g>
            <rect x="-18" y="-2.2" width="36" height="4.4" rx="2.2" fill="url(#needleSteel)" stroke="#64748b" strokeWidth="0.6" />
            <polygon points="18,-2.2 28,0 18,2.2" fill="#e2e8f0" />
            <ellipse cx="-11" cy="0" rx="3.4" ry="1.1" fill="#9f1239" />
            <animateMotion dur="7s" repeatCount="indefinite" path={threadPath} rotate="auto" />
          </g>
        )}

        {/* Pulsing Saffron & Rose Sparkles */}
        {[
          { x: 212, y: 112, s: 1, c: "#f59e0b", delay: "0s" },
          { x: 516, y: 92, s: 1.15, c: "#fbbf24", delay: "0.7s" },
          { x: 172, y: 205, s: 0.85, c: "#be123c", delay: "1.2s" },
          { x: 548, y: 196, s: 0.95, c: "#f59e0b", delay: "0.4s" },
          { x: 360, y: 28, s: 1.05, c: "#fbbf24", delay: "1.6s" },
        ].map((sp, idx) => (
          <g
            key={idx}
            transform={`translate(${sp.x}, ${sp.y}) scale(${sp.s})`}
          >
            <path
              d="M 0 -10 Q 1 -1 10 0 Q 1 1 0 10 Q -1 1 -10 0 Q -1 -1 0 -10 Z"
              fill={sp.c}
              className="animate-sparkle"
              style={{ animationDelay: sp.delay }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
