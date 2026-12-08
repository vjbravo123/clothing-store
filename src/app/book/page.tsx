import { Suspense } from "react";
import type { Metadata } from "next";
import BookingForm from "@/components/booking/BookingForm";
import { SITE_CONFIG, buildOgImages, getOgImageUrl } from "@/lib/siteConfig";
import { CalendarHeart, Clock3, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Book Ladies Tailor Appointment",
  description:
    "Book custom Indian suit stitching, bridal blouse tailoring, or express alterations with master tailor Uma Joshi in Lajpat Nagar, Sahibabad, Ghaziabad.",
  alternates: { canonical: "/book" },
  openGraph: {
    title: "Book Tailor Appointment | Silai Studio by Uma Joshi",
    description:
      "Schedule custom ladies' suit stitching, bridal blouse fitting, or alterations with Uma Joshi in Sahibabad, Ghaziabad.",
    url: `${SITE_CONFIG.siteUrl}/book`,
    siteName: SITE_CONFIG.fullBrandName,
    locale: "en_IN",
    type: "website",
    images: buildOgImages(),
  },
  twitter: {
    card: "summary_large_image",
    title: "Book Tailor Appointment | Silai Studio by Uma Joshi",
    description:
      "Schedule custom ladies' suit stitching, bridal blouse fitting, or alterations with Uma Joshi in Sahibabad, Ghaziabad.",
    images: [{ url: getOgImageUrl(), alt: SITE_CONFIG.ogImage.alt }],
  },
};

export default function BookPage() {
  return (
    <main className="boutique-hero-bg min-h-[70vh] px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl items-start gap-7 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12">
        <section className="rounded-[2rem] bg-rose-900 p-6 text-amber-50 shadow-[0_28px_70px_-36px_rgba(36,29,39,0.55)] sm:p-9 lg:sticky lg:top-28">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
            A fitting made for you
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
            Let&apos;s create something beautiful.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-amber-100/85 sm:text-base">
            Choose your service and a preferred date. {SITE_CONFIG.tailorName} will call you to confirm your appointment.
          </p>

          <div className="mt-8 space-y-4 border-t border-amber-200/20 pt-6">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-amber-200/30 bg-white/10 text-amber-300">
                <CalendarHeart className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold">Personal appointment</p>
                <p className="mt-0.5 text-xs text-amber-100/75">Your preferred date and service, confirmed by phone.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-amber-200/30 bg-white/10 text-amber-300">
                <Clock3 className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold">Boutique hours</p>
                <p className="mt-0.5 text-xs text-amber-100/75">{SITE_CONFIG.hours.regular}</p>
                <p className="text-xs text-amber-100/75">{SITE_CONFIG.hours.monday}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-amber-200/30 bg-white/10 text-amber-300">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold">Visit our boutique</p>
                <p className="mt-0.5 text-xs text-amber-100/75">{SITE_CONFIG.address.full}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="rounded-[2rem] border border-amber-200/80 bg-white/70 p-3 shadow-xl shadow-rose-950/5 backdrop-blur sm:p-6 lg:p-8">
          <div className="mb-5 px-2 pt-2 sm:px-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">Your appointment request</p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-rose-950 sm:text-4xl">Tell us what you have in mind</h2>
          </div>
          <Suspense fallback={<div className="mx-auto h-96 max-w-xl animate-pulse rounded-3xl bg-amber-100/70" aria-hidden="true" />}>
            <BookingForm />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
