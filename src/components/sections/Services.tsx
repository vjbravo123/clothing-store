import Link from "next/link";
import { SERVICES } from "@/features/booking/services";
import ServiceIcon from "@/components/svg/ServiceIcon";
import { ArrowRight, Award, HeartHandshake, Sparkles } from "lucide-react";

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative border-y border-amber-200/60 bg-gradient-to-b from-rose-50/90 via-amber-50/55 to-amber-50 px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
          Master Tailoring Atelier
        </p>
        <h2
          id="services-heading"
          className="font-display mt-2 text-4xl font-semibold text-rose-950 sm:text-5xl"
        >
          Tailoring Services
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#6b4c53] sm:text-base">
          Stitched by hand by master tailor{" "}
          <strong className="font-semibold text-rose-950">Uma Joshi</strong>{" "}
          with 20+ years of care in Lajpat Nagar, Sahibabad, personal
          measurement trials, and heirloom finishing.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <Link
              key={s.id}
              href={`/book?service=${encodeURIComponent(s.id)}`}
              className="group flex flex-col justify-between rounded-2xl border border-amber-200/90 bg-[#fffdf7] p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-rose-300 hover:shadow-xl hover:shadow-rose-950/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-13 items-center justify-center rounded-2xl border border-amber-200 bg-amber-50 transition-transform duration-300 group-hover:scale-105">
                    <ServiceIcon name={s.icon} className="size-8" />
                  </span>
                  <span className="rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-900">
                    {s.turnaround}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-2xl font-bold text-rose-950">
                  {s.id}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6b4c53]">
                  {s.desc}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-amber-100 pt-3 text-xs font-semibold">
                <span className="text-amber-800">From {s.startingAt}</span>
                <span className="inline-flex items-center gap-1 text-rose-800 transition-transform group-hover:translate-x-0.5">
                  Select <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Craftsmanship Promise Strip */}
        <div className="mx-auto mt-10 grid max-w-4xl gap-4 rounded-2xl border border-amber-200/80 bg-white/80 p-5 text-left shadow-sm sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <Award className="size-5 shrink-0 text-amber-600" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-rose-950">20+ Years Mastery</p>
              <p className="text-xs text-[#6b4c53]">Stitched personally by Uma Joshi</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <HeartHandshake className="size-5 shrink-0 text-rose-800" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-rose-950">Custom Trial Fit</p>
              <p className="text-xs text-[#6b4c53]">Complimentary fit adjustments</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Sparkles className="size-5 shrink-0 text-amber-600" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-rose-950">Delicate Finishing</p>
              <p className="text-xs text-[#6b4c53]">Hand-hemmed seams &amp; piping</p>
            </div>
          </div>
        </div>

        <Link
          href="/book"
          className="mt-9 inline-flex min-h-12 items-center gap-2 rounded-full bg-rose-900 px-8 py-3.5 text-sm font-semibold text-amber-50 shadow-lg shadow-rose-950/20 transition-all hover:bg-rose-800 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 active:translate-y-px"
        >
          Book an appointment
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
