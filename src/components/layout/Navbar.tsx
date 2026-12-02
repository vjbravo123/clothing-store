"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X, CalendarHeart, Sparkles } from "lucide-react";
import WhatsAppIcon from "@/components/svg/WhatsAppIcon";
import { buildGeneralWhatsAppUrl, DISPLAY_PHONE } from "@/lib/whatsapp";

export default function Navbar() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openDrawer = async () => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    if (!CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r))
      );
    }

    scroller.scrollTo({ left: 0, behavior: "auto" });
  };

  const closeDrawer = () => {
    const scroller = scrollerRef.current;
    const dialog = dialogRef.current;
    if (!scroller || !dialog) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      dialog.close();
      setIsOpen(false);
      return;
    }

    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 1);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && dialog.open) {
          dialog.close();
          setIsOpen(false);
        } else if (entry.intersectionRatio >= 0.99 && dialog.open) {
          setIsOpen(true);
        }
      },
      { root: dialog, threshold: [visibleThreshold, 1] }
    );
    observer.observe(sheet);

    let cleanupScroll: (() => void) | undefined;
    if (!CSS.supports("animation-timeline: scroll()")) {
      const onScroll = () => {
        const ratio = Math.max(
          0,
          Math.min(1, 1 - scroller.scrollLeft / Math.max(sheet.offsetWidth, 1))
        );
        dialog.style.setProperty("--drawer-backdrop", String(ratio));
      };
      scroller.addEventListener("scroll", onScroll, { passive: true });
      cleanupScroll = () => scroller.removeEventListener("scroll", onScroll);
    }

    const onCancel = (e: Event) => {
      if (e.cancelable) {
        e.preventDefault();
        closeDrawer();
      }
    };
    dialog.addEventListener("cancel", onCancel);

    return () => {
      observer.disconnect();
      cleanupScroll?.();
      dialog.removeEventListener("cancel", onCancel);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-amber-400/20 bg-rose-900/95 text-amber-50 shadow-sm backdrop-blur-md">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-3 sm:px-6 sm:py-3.5"
        >
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 sm:gap-3"
          >
            {/* Bespoke Spool & Needle Crest */}
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-amber-400/40 bg-rose-950/80 shadow-inner transition-transform duration-300 group-hover:scale-105 sm:size-10">
              <svg
                viewBox="0 0 32 32"
                className="size-5 sm:size-6"
                aria-hidden="true"
              >
                <rect
                  x="10"
                  y="7"
                  width="12"
                  height="18"
                  rx="2"
                  fill="#f59e0b"
                />
                <rect x="8" y="6" width="16" height="3" rx="1.5" fill="#fde68a" />
                <rect x="8" y="23" width="16" height="3" rx="1.5" fill="#fde68a" />
                <path
                  d="M7 24 L25 6"
                  stroke="#fffbeb"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle cx="24" cy="7" r="1.4" fill="#9f1239" />
              </svg>
            </span>
            <div className="min-w-0">
              <span className="font-display block truncate text-xl font-bold leading-none tracking-wide text-amber-50 sm:text-2xl">
                Silai Studio
              </span>
              <span className="block truncate text-[9.5px] font-medium uppercase tracking-[0.12em] text-amber-300/90 sm:text-[11px] sm:tracking-[0.18em]">
                Bespoke Suits &amp; Tailoring
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-7 text-sm font-medium md:flex">
            <Link
              href="/#collection"
              className="relative py-1 text-amber-100 transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
            >
              Collection
            </Link>
            <Link
              href="/#services"
              className="relative py-1 text-amber-100 transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
            >
              Services
            </Link>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-rose-950 shadow-md shadow-rose-950/30 transition-all hover:bg-amber-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200 active:translate-y-px"
            >
              <CalendarHeart className="size-4" aria-hidden="true" />
              Book Tailor
            </Link>
          </div>

          {/* Mobile Drawer Trigger */}
          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <Link
              href="/book"
              className="hidden min-h-9 items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-rose-950 shadow hover:bg-amber-300 min-[375px]:inline-flex"
            >
              Book Tailor
            </Link>
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex size-11 items-center justify-center rounded-full border border-amber-400/30 bg-rose-950/60 text-amber-100 transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-amber-300"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Native <dialog> Scroll-Snap Navigation Drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        className="Drawer"
        aria-label="Mobile navigation menu"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="Drawer-scroller">
          <nav
            ref={sheetRef}
            aria-label="Mobile links"
            className="Drawer-sheet flex flex-col justify-between bg-rose-950 p-6 text-amber-50 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-amber-400/20 pb-4">
                <div>
                  <p className="font-display text-2xl font-bold text-amber-50">
                    Silai Studio
                  </p>
                  <p className="text-xs uppercase tracking-widest text-amber-300">
                    Handcrafted Boutique
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  autoFocus
                  className="inline-flex size-11 items-center justify-center rounded-full border border-amber-400/30 bg-rose-900/70 text-amber-100 hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-amber-300"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-6 space-y-2 text-base font-medium">
                <li>
                  <Link
                    href="/"
                    onClick={closeDrawer}
                    className="flex min-h-12 items-center rounded-xl px-3.5 py-2.5 text-amber-100 transition hover:bg-rose-900/80 hover:text-amber-300"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#collection"
                    onClick={closeDrawer}
                    className="flex min-h-12 items-center rounded-xl px-3.5 py-2.5 text-amber-100 transition hover:bg-rose-900/80 hover:text-amber-300"
                  >
                    Suit Collection
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#services"
                    onClick={closeDrawer}
                    className="flex min-h-12 items-center rounded-xl px-3.5 py-2.5 text-amber-100 transition hover:bg-rose-900/80 hover:text-amber-300"
                  >
                    Tailoring Services
                  </Link>
                </li>
                <li className="pt-3">
                  <Link
                    href="/book"
                    onClick={closeDrawer}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3 font-semibold text-rose-950 shadow-md transition hover:bg-amber-300"
                  >
                    <Sparkles className="size-4" aria-hidden="true" />
                    Book Master Tailor
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 pb-[env(safe-area-inset-bottom)]">
              <a
                href={buildGeneralWhatsAppUrl(
                  "Namaste Silai Studio! I would like to inquire about your suit collection."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-emerald-500"
              >
                <WhatsAppIcon className="size-4" />
                Chat on WhatsApp
              </a>
              <div className="rounded-2xl border border-amber-400/20 bg-rose-900/40 p-4 text-xs leading-relaxed text-amber-200/90">
                <p className="font-semibold text-amber-300">Boutique Hours</p>
                <p className="mt-1">Tue – Sun: 10:30 AM – 8:00 PM</p>
                <p>Phone: {DISPLAY_PHONE}</p>
              </div>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
