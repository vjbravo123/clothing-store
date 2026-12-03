import Link from "next/link";
import { notFound } from "next/navigation";
import mongoose from "mongoose";
import type { Metadata } from "next";
import { connectDB } from "@/lib/db";
import Suit from "@/models/Suit";
import { SITE_CONFIG, buildOgImages, getOgImageUrl } from "@/lib/siteConfig";
import { buildSuitOrderWhatsAppUrl, formatINR } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/svg/WhatsAppIcon";
import PurchaseRequestButton from "@/features/suits/components/PurchaseRequestButton";
import SuitPurchaseActions from "@/features/suits/components/SuitPurchaseActions";
import SuitCard from "@/features/suits/components/SuitCard";
import SuitGallery from "@/features/suits/components/SuitGallery";
import ThreadDivider from "@/components/svg/ThreadDivider";
import { ArrowLeft, CheckCircle2, Scissors, Sparkles } from "lucide-react";

type SuitDoc = {
  _id: string;
  name: string;
  category: string;
  fabric?: string;
  description?: string;
  image?: string;
  images?: string[];
  price: number;
  discountPrice?: number;
  inStock?: boolean;
};

async function getSuitAndRelated(id: string) {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  await connectDB();
  const doc = await Suit.findById(id).lean();
  if (!doc) return null;

  const suit: SuitDoc = {
    _id: String(doc._id),
    name: doc.name,
    category: doc.category,
    fabric: doc.fabric,
    description: doc.description,
    image: doc.image,
    images: doc.images,
    price: doc.price,
    discountPrice: doc.discountPrice,
    inStock: doc.inStock,
  };

  const relatedDocs = await Suit.find({
    _id: { $ne: doc._id },
    category: doc.category,
  })
    .limit(4)
    .lean();

  const related: SuitDoc[] = relatedDocs.map((r) => ({
    _id: String(r._id),
    name: r.name,
    category: r.category,
    fabric: r.fabric,
    description: r.description,
    image: r.image,
    images: r.images,
    price: r.price,
    discountPrice: r.discountPrice,
    inStock: r.inStock,
  }));

  return { suit, related };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const data = await getSuitAndRelated(id);
  if (!data) {
    return { title: "Suit Not Found – Silai Studio" };
  }
  const desc =
    data.suit.description ||
    `${data.suit.name} (${data.suit.category}) crafted in ${data.suit.fabric ?? "premium Indian fabric"}. Available to order from Silai Studio by Uma Joshi in Sahibabad, Ghaziabad.`;

  const ogAlt = `${data.suit.name} – ${SITE_CONFIG.ogImage.alt}`;

  return {
    title: `${data.suit.name} – ${data.suit.category}`,
    description: desc,
    alternates: { canonical: `/suits/${id}` },
    openGraph: {
      title: `${data.suit.name} | Silai Studio by Uma Joshi`,
      description: desc,
      url: `${SITE_CONFIG.siteUrl}/suits/${id}`,
      siteName: SITE_CONFIG.fullBrandName,
      locale: "en_IN",
      type: "website",
      images: buildOgImages(ogAlt),
    },
    twitter: {
      card: "summary_large_image",
      title: `${data.suit.name} | Silai Studio by Uma Joshi`,
      description: desc,
      images: [{ url: getOgImageUrl(), alt: ogAlt }],
    },
  };
}

export default async function SuitDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getSuitAndRelated(id);
  if (!data) notFound();

  const { suit, related } = data;
  const off = suit.discountPrice
    ? Math.round(100 - (suit.discountPrice / suit.price) * 100)
    : 0;
  const finalPrice = suit.discountPrice ?? suit.price;
  // Gallery: `images` if present, else the single `image`; de-duplicated.
  const gallery = Array.from(
    new Set((suit.images?.length ? suit.images : [suit.image]).filter(Boolean) as string[])
  );

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: suit.name,
    category: suit.category,
    material: suit.fabric,
    description:
      suit.description ||
      `Handpicked ${suit.category} Indian suit available at Silai Studio by Uma Joshi, Sahibabad.`,
    image: gallery.length
      ? gallery.map((u) => (u.startsWith("http") ? u : `${SITE_CONFIG.siteUrl}${u}`))
      : undefined,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.fullBrandName,
    },
    offers: {
      "@type": "Offer",
      url: `${SITE_CONFIG.siteUrl}/suits/${suit._id}`,
      priceCurrency: "INR",
      price: finalPrice,
      availability:
        suit.inStock !== false
          ? "https://schema.org/InStock"
          : "https://schema.org/PreOrder",
      seller: {
        "@type": "ClothingStore",
        name: SITE_CONFIG.fullBrandName,
      },
    },
  };

  return (
    <main className="boutique-hero-bg px-4 pb-36 pt-8 sm:px-6 sm:pt-10 lg:pb-14 lg:pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <div className="mx-auto max-w-6xl">
        {/* Back Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <Link
            href="/#collection"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-amber-300 bg-white/85 px-4 py-1.5 text-sm font-semibold text-rose-950 shadow-sm transition hover:border-rose-800 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-rose-900"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Suit Collection
          </Link>
        </nav>

        {/* Main Product Card */}
        <article className="grid overflow-hidden rounded-3xl border border-amber-200/90 bg-[#fffdf7] shadow-xl shadow-rose-950/10 lg:grid-cols-[1.05fr_1fr]">
          {/* Suit Illustration Showcase */}
          <div className="relative flex items-center justify-center bg-gradient-to-b from-amber-50 to-rose-50/70 p-4 pt-14 sm:p-10">
            {off > 0 && (
              <span className="absolute left-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3.5 py-1.5 text-xs font-bold tracking-wide text-rose-950 shadow">
                <Sparkles className="size-3.5" aria-hidden="true" />
                {off}% OFF
              </span>
            )}

            <SuitGallery images={gallery} alt={suit.name} />
          </div>

          {/* Product Details & Purchase CTA */}
          <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-10">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-block rounded-full bg-rose-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-rose-900">
                  {suit.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                  {suit.inStock !== false
                    ? "Available to Order"
                    : "Made to Order"}
                </span>
              </div>

              <div>
                <h1 className="font-display text-3xl font-bold leading-tight text-rose-950 sm:text-4xl">
                  {suit.name}
                </h1>
                {suit.fabric && (
                  <p className="mt-2 text-sm font-semibold text-amber-800">
                    Fabric &amp; Craft: {suit.fabric}
                  </p>
                )}
              </div>

              {/* Price Box */}
              <div className="flex flex-wrap items-baseline gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-4">
                <span className="text-3xl font-bold text-rose-900">
                  {formatINR(finalPrice)}
                </span>
                {off > 0 && (
                  <>
                    <span className="text-base text-[#8a6d73] line-through">
                      {formatINR(suit.price)}
                    </span>
                    <span className="ml-auto rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                      You save {formatINR(suit.price - finalPrice)}
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <div className="space-y-2 border-t border-amber-100 pt-4">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-900">
                  Suit Details
                </h2>
                <p className="text-sm leading-relaxed text-[#5c3d44] sm:text-base">
                  {suit.description ||
                    "Handpicked Indian festive ensemble crafted with rich traditional weave, delicate border finishing, and matching dupatta."}
                </p>
              </div>

              <SuitPurchaseActions suit={suit} />
            </div>

            {/* Optional Custom Tailoring Note */}
            <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-rose-200/80 bg-rose-50/60 px-4 py-3 text-xs text-rose-950">
              <span className="flex items-center gap-2">
                <Scissors
                  className="size-4 shrink-0 text-rose-800"
                  aria-hidden="true"
                />
                Need custom measurements or extra alteration?
              </span>
              <Link
                href={`/book?service=Stitching&suit=${encodeURIComponent(suit.name)}`}
                className="shrink-0 font-semibold text-rose-800 underline-offset-4 hover:underline"
              >
                Book Tailor →
              </Link>
            </div>
          </div>
        </article>

        {/* Related Suits */}
        {related.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="mt-14 space-y-6"
          >
            <ThreadDivider />
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">
                More in {suit.category}
              </p>
              <h2
                id="related-heading"
                className="font-display mt-1 text-3xl font-bold text-rose-950"
              >
                You May Also Love
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {related.map((r) => (
                <SuitCard key={r._id} suit={r} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Bottom Bar: price + both purchase actions */}
      <div className="fixed inset-x-0 bottom-0 z-20 space-y-2 border-t border-amber-200 bg-[#fffdf7]/95 px-3 pt-2.5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(76,5,25,0.08)] backdrop-blur-md lg:hidden">
        <div className="flex items-baseline justify-between gap-3 px-1">
          <p className="min-w-0 truncate text-xs font-medium text-[#6b4c53]">
            {suit.name}
          </p>
          <div className="flex shrink-0 items-baseline gap-1.5">
            <span className="text-lg font-bold text-rose-900">
              {formatINR(finalPrice)}
            </span>
            {off > 0 && (
              <span className="text-xs text-[#8a6d73] line-through">
                {formatINR(suit.price)}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-stretch gap-2">
          <PurchaseRequestButton
            compact
            suitId={suit._id}
            suitName={suit.name}
          />
          <a
            href={buildSuitOrderWhatsAppUrl(suit)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-3 text-sm font-semibold text-white shadow-md transition hover:bg-emerald-500 active:translate-y-px"
          >
            <WhatsAppIcon className="size-4" />
            Buy Now
          </a>
        </div>
      </div>
    </main>
  );
}
