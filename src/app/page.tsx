import { Suspense } from "react";
import type { Metadata } from "next";
import BookingForm from "@/features/booking/components/BookingForm";
import ThreadDivider from "@/components/svg/ThreadDivider";
import { SITE_CONFIG, buildOgImages, getOgImageUrl } from "@/lib/siteConfig";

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
    <main className="px-4 py-12">
      <h1 className="text-center text-3xl font-bold text-rose-900">Book a Tailor</h1>
      <p className="text-center text-gray-600">Pick a service, choose a date, and we will call you to confirm.</p>
      <ThreadDivider />
      <Suspense fallback={<div className="mx-auto mt-8 h-96 max-w-xl animate-pulse rounded-3xl bg-amber-50" aria-hidden="true" />}>
        <BookingForm />
      </Suspense>
    </main>
  );
}