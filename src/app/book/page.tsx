import type { Metadata } from "next";
import { Suspense } from "react";
import BookingForm from "@/features/booking/components/BookingForm";
import ThreadDivider from "@/components/svg/ThreadDivider";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { Clock, MapPin, PhoneCall, Ruler, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title:
    "Book Ladies Tailor Uma Joshi – Lajpat Nagar, Sahibabad, Ghaziabad",
  description:
    "Schedule bespoke suit stitching, bridal blouse tailoring, custom Anarkali design, or fitting alterations with master tailor Uma Joshi in Lajpat Nagar, Sahibabad, Ghaziabad (UP 201005).",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <main className="boutique-hero-bg px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-white/85 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-rose-900 shadow-sm">
            <Sparkles className="size-3.5 text-amber-500" aria-hidden="true" />
            Master Tailor: {SITE_CONFIG.tailorName} · Sahibabad 201005
          </span>
          <h1 className="font-display mt-4 text-3xl font-bold text-rose-950 sm:text-5xl">
            Book Ladies Tailor {SITE_CONFIG.tailorName}
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#5c3d44] sm:text-base">
            Every stitch is crafted by hand with 20+ years of experience at our{" "}
            {SITE_CONFIG.address.street} studio. Pick a service, choose your
            date, and we will call you to confirm.
          </p>
        </div>

        <ThreadDivider />

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.35fr_0.85fr]">
          <Suspense
            fallback={
              <div className="h-[34rem] animate-pulse rounded-3xl border border-amber-200 bg-white/70" />
            }
          >
            <BookingForm />
          </Suspense>

          {/* Warm Boutique Expectations Sidebar */}
          <aside className="space-y-5 rounded-3xl border border-amber-200/90 bg-white/85 p-6 shadow-md backdrop-blur-sm">
            <h2 className="font-display text-2xl font-bold text-rose-950">
              Studio &amp; Appointment Details
            </h2>
            <ul className="space-y-4 text-sm text-[#5c3d44]">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-900">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-rose-950">Boutique Address</p>
                  <p className="text-xs leading-relaxed text-[#6b4c53]">
                    {SITE_CONFIG.address.full}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-800">
                  <PhoneCall className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-rose-950">
                    Same-Day Confirmation Call
                  </p>
                  <p className="text-xs leading-relaxed text-[#6b4c53]">
                    We call from {SITE_CONFIG.phoneDisplay} within a few hours
                    to confirm your slot.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-900">
                  <Ruler className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-rose-950">
                    Bespoke Measurements &amp; Trial
                  </p>
                  <p className="text-xs leading-relaxed text-[#6b4c53]">
                    Bring your favorite fitting kurti or get measured fresh by{" "}
                    {SITE_CONFIG.tailorName}.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-800">
                  <Clock className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-rose-950">
                    Studio Hours &amp; Express Care
                  </p>
                  <p className="text-xs leading-relaxed text-[#6b4c53]">
                    {SITE_CONFIG.hours.regular}. Urgent wedding alterations
                    accommodated on request.
                  </p>
                </div>
              </li>
            </ul>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-4 text-xs leading-relaxed text-rose-950">
              <p className="font-semibold text-rose-900">
                Note from {SITE_CONFIG.tailorName}
              </p>
              <p className="mt-1 italic text-[#5c3d44]">
                &ldquo;Whether it is a bridal lehenga blouse or your everyday
                cotton kurta, we stitch every seam as if it were for
                family.&rdquo;
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
