import Link from "next/link";
import { Clock, MapPin, Phone, Scissors } from "lucide-react";
import WhatsAppIcon from "@/components/svg/WhatsAppIcon";
import {
  buildGeneralWhatsAppUrl,
  DISPLAY_PHONE,
  WHATSAPP_NUMBER,
} from "@/lib/whatsapp";
import { SITE_CONFIG } from "@/lib/siteConfig";

export default function Footer() {
  const whatsappUrl = buildGeneralWhatsAppUrl(
    "Namaste Uma Joshi ji (Silai Studio)! I would like to inquire about buying a suit or booking a tailoring appointment."
  );

  return (
    <footer className="relative border-t-4 border-amber-500/70 bg-rose-950 text-amber-100">
      {/* Subtle stitched gold accent line */}
      <div
        className="h-1 w-full bg-[repeating-linear-gradient(90deg,#f59e0b_0_10px,transparent_10px_18px)] opacity-60"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-3">
        {/* Brand Story */}
        <div className="space-y-3">
          <p className="font-display text-3xl font-bold tracking-wide text-amber-50">
            Silai Studio
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
            <Scissors className="size-3.5" aria-hidden="true" />
            Master Tailor: {SITE_CONFIG.tailorName}
          </p>
          <p className="max-w-sm text-sm leading-relaxed text-amber-200/85">
            Handcrafted Indian suits and bespoke ladies&apos; tailoring by{" "}
            <strong className="font-semibold text-amber-100">
              {SITE_CONFIG.tailorName}
            </strong>
            , serving Lajpat Nagar, Sahibabad &amp; Ghaziabad with 20+ years of
            care and craftsmanship.
          </p>
          <div className="pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <WhatsAppIcon className="size-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Contact & Hours */}
        <div className="space-y-3 text-sm">
          <h3 className="font-display text-xl font-semibold text-amber-300">
            Visit &amp; Contact
          </h3>
          <address className="not-italic">
            <ul className="space-y-2.5 text-amber-100/90">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="size-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="underline-offset-4 hover:text-amber-300 hover:underline"
                >
                  {DISPLAY_PHONE}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <div>
                  <p>{SITE_CONFIG.hours.regular}</p>
                  <p className="text-amber-200/70">
                    {SITE_CONFIG.hours.monday}
                  </p>
                </div>
              </li>
            </ul>
          </address>
        </div>

        {/* Quick Links & Local Service Areas */}
        <div className="space-y-3 text-sm">
          <h3 className="font-display text-xl font-semibold text-amber-300">
            Explore &amp; Areas Served
          </h3>
          <ul className="space-y-2 text-amber-100/90">
            <li>
              <Link
                href="/#collection"
                className="inline-block py-1 transition-colors hover:text-amber-300"
              >
                Indian Suit Collection
              </Link>
            </li>
            <li>
              <Link
                href="/#services"
                className="inline-block py-1 transition-colors hover:text-amber-300"
              >
                Ladies Tailoring in Sahibabad
              </Link>
            </li>
            <li>
              <Link
                href="/book"
                className="inline-block py-1 transition-colors hover:text-amber-300"
              >
                Book Appointment with {SITE_CONFIG.tailorName}
              </Link>
            </li>
          </ul>
          <p className="pt-1 text-xs leading-relaxed text-amber-200/75">
            Serving {SITE_CONFIG.areasServed.join(", ")} (201005).
          </p>
        </div>
      </div>

      <div className="border-t border-rose-900/80 px-6 py-4 text-center text-xs text-amber-200/70">
        © 2026 {SITE_CONFIG.fullBrandName} · Lajpat Nagar, Sahibabad, Ghaziabad
        201005.
      </div>
    </footer>
  );
}
