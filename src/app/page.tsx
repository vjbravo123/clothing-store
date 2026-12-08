import type { Metadata } from "next";
import Link from "next/link";
import HeroSvg from "@/components/svg/HeroSvg";
import Petals from "@/components/svg/Petals";
import ThreadDivider from "@/components/svg/ThreadDivider";
import Services from "@/components/sections/Services";
import SuitGrid from "@/components/suits/SuitGrid";
import { SITE_CONFIG } from "@/lib/siteConfig";
import {
  CalendarHeart,
  MapPin,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Silai Studio by Uma Joshi – Indian Suits & Ladies Tailor in Sahibabad, Ghaziabad",
  description:
    "Buy handpicked Anarkali, Patiala, Sharara & Straight suits or book custom ladies' stitching, bridal blouses & alterations with Uma Joshi in Lajpat Nagar, Sahibabad, Ghaziabad (UP 201005).",
  alternates: { canonical: "/" },
};

const FAQ_ITEMS = [
  {
    q: "Where is Silai Studio by Uma Joshi located?",
    a: "Our boutique and tailoring studio is located in Lajpat Nagar, Sahibabad, Ghaziabad, Uttar Pradesh (PIN 201005), convenient for customers from Rajendra Nagar, Shalimar Garden, Vaishali, and Indirapuram.",
  },
  {
    q: "How can I buy an Indian suit from the collection?",
    a: "Browse our Anarkali, Patiala, Straight, and Sharara suits, open any suit for full fabric and pricing details, and tap 'Buy Now on WhatsApp' to order directly on +91 89201 27324.",
  },
  {
    q: "What ladies' tailoring services does Uma Joshi offer?",
    a: "With 20+ years of experience, Uma Joshi specializes in fresh suit stitching from your fabric, bridal blouse & lehenga choli fitting, custom Anarkali/Sharara designs, dupatta gota-patti finishing, and express alterations.",
  },
  {
    q: "Do I need an appointment for measurements or alterations?",
    a: "You can book a slot online on our Book Tailor page or call/WhatsApp +91 89201 27324. We are open Tuesday to Sunday from 10:30 AM to 8:00 PM.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Festive Handcrafted Boutique Hero */}
      <section className="boutique-hero-bg relative overflow-hidden border-b border-amber-200/70 px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <Petals />

        <div className="relative mx-auto grid max-w-7xl items-center gap-7 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
          <div className="relative z-10 text-center lg:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-white/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-900 shadow-sm backdrop-blur-sm sm:gap-2 sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[0.18em]">
            <Sparkles className="size-3.5 shrink-0 text-amber-500" aria-hidden="true" />
            By Master Tailor Uma Joshi · Sahibabad, Ghaziabad
          </span>

          <h1 className="font-display mt-5 text-4xl font-semibold leading-[1.02] tracking-tight text-rose-950 min-[380px]:text-5xl sm:text-6xl lg:text-7xl">
            Handpicked Indian Suits,{" "}
            <span className="italic text-rose-700">Tailored to Your Grace</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#5c3d44] sm:text-base lg:mx-0 lg:text-lg">
            Shop festive Anarkalis, pleated Patialas, Shararas, and Banarasi
            suits directly on WhatsApp, or book bespoke ladies&apos; tailoring
            with <strong className="font-semibold text-rose-950">Uma Joshi</strong>{" "}
            in Lajpat Nagar, Sahibabad (201005).
          </p>

          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 min-[420px]:flex-row min-[420px]:items-center lg:justify-start sm:mt-7 sm:gap-3.5">
            <Link
              href="#collection"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-rose-900 px-7 py-3 text-sm font-semibold text-amber-50 shadow-lg shadow-rose-950/20 transition-all hover:bg-rose-800 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 active:translate-y-px"
            >
              Explore Suit Collection
            </Link>
            <Link
              href="/book"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-7 py-3 text-sm font-semibold text-rose-950 shadow-sm transition-all hover:border-rose-400 hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 active:translate-y-px"
            >
              <CalendarHeart className="size-4 text-rose-900" aria-hidden="true" />
              Book Tailor Appointment
            </Link>
          </div>

          {/* Mobile-Friendly Trust Strip */}
          <div className="mx-auto mt-7 flex max-w-xl flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-amber-300/70 pt-5 text-xs font-medium text-[#5c3d44] lg:mx-0 lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-emerald-700" aria-hidden="true" />
              20+ Years Experience
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="size-3.5 text-rose-800" aria-hidden="true" />
              Direct WhatsApp Order
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-amber-600" aria-hidden="true" />
              Lajpat Nagar, Sahibabad
            </span>
          </div>

          </div>

          <div className="relative isolate flex min-h-64 items-center justify-center overflow-hidden rounded-[2rem] border border-amber-300/70 bg-gradient-to-br from-rose-50 via-amber-50 to-emerald-50 p-2 shadow-[0_28px_70px_-36px_rgba(36,29,39,0.38)] sm:min-h-80 sm:p-5 lg:min-h-[28rem]">
            <div aria-hidden="true" className="absolute inset-4 rounded-[1.6rem] border border-amber-400/50" />
            <HeroSvg />
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-amber-300/80 bg-white/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-rose-900 shadow-sm backdrop-blur sm:bottom-6 sm:text-xs">
              Crafted for your celebrations
            </span>
          </div>
        </div>
      </section>

      <ThreadDivider />
      <SuitGrid />
      <ThreadDivider />
      <Services />

      {/* Local Boutique SEO Heritage & FAQ Section */}
      <section
        aria-labelledby="boutique-story-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="grid gap-8 rounded-3xl border border-amber-200/90 bg-[#fffdf7] p-6 shadow-sm sm:p-10 lg:grid-cols-[1.05fr_1fr]">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">
              Trusted Local Boutique · PIN 201005
            </p>
            <h2
              id="boutique-story-heading"
              className="font-display text-3xl font-bold text-rose-950 sm:text-4xl"
            >
              Bespoke Ladies&apos; Tailoring &amp; Ethnic Suits in Sahibabad
            </h2>
            <p className="text-sm leading-relaxed text-[#5c3d44] sm:text-base">
              Founded by master tailor{" "}
              <strong className="font-semibold text-rose-950">
                {SITE_CONFIG.tailorName}
              </strong>
              , Silai Studio brings two decades of personal fitting expertise and
              curated festive Indian suits to families across{" "}
              {SITE_CONFIG.address.full}. From wedding Anarkalis and bridal
              blouses to everyday cotton Patialas, every garment is handled with
              precision, clean inner finishing, and warm family care.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {SITE_CONFIG.areasServed.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-amber-200 bg-amber-50/90 px-3 py-1 text-xs font-medium text-rose-900"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-2xl font-bold text-rose-950">
              Frequently Asked Questions
            </h3>
            <div className="space-y-2.5">
              {FAQ_ITEMS.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-amber-200/80 bg-white px-4 py-3 text-sm"
                >
                  <summary className="cursor-pointer list-none font-semibold text-rose-950 marker:hidden">
                    <span className="flex items-center justify-between gap-2">
                      {item.q}
                      <span
                        className="text-rose-700 transition-transform group-open:rotate-45"
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-2 text-xs leading-relaxed text-[#5c3d44] sm:text-sm">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
