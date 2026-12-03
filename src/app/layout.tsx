import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/store/StoreProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BoutiquePreloader from "@/components/layout/BoutiquePreloader";
import { SITE_CONFIG, buildOgImages, getOgImageUrl } from "@/lib/siteConfig";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#9f1239",
};

const ogImageUrl = getOgImageUrl();
const defaultOgImages = buildOgImages();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default:
      "Silai Studio by Uma Joshi – Indian Suits & Ladies Tailor in Sahibabad, Ghaziabad",
    template: "%s | Silai Studio – Uma Joshi",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Silai Studio",
    "Uma Joshi tailor",
    "ladies tailor in Sahibabad",
    "tailor in Lajpat Nagar Sahibabad",
    "ladies boutique Ghaziabad 201005",
    "Indian suits Sahibabad",
    "Anarkali suit Ghaziabad",
    "Patiala salwar suit",
    "Sharara suit boutique",
    "bridal blouse stitching Sahibabad",
    "custom suit tailoring Ghaziabad",
    "suit alteration near Lajpat Nagar",
  ],
  authors: [{ name: SITE_CONFIG.tailorName }],
  creator: SITE_CONFIG.fullBrandName,
  publisher: SITE_CONFIG.fullBrandName,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.fullBrandName,
    title:
      "Silai Studio by Uma Joshi – Indian Suits & Ladies Tailor in Sahibabad, Ghaziabad",
    description: SITE_CONFIG.description,
    images: defaultOgImages,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Silai Studio by Uma Joshi – Indian Suits & Ladies Tailor in Sahibabad",
    description: SITE_CONFIG.description,
    images: [
      {
        url: ogImageUrl,
        alt: SITE_CONFIG.ogImage.alt,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["ClothingStore", "LocalBusiness"],
  name: SITE_CONFIG.fullBrandName,
  alternateName: SITE_CONFIG.brandName,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.siteUrl,
  image: ogImageUrl,
  telephone: `+${SITE_CONFIG.whatsappNumber}`,
  priceRange: "₹₹",
  founder: {
    "@type": "Person",
    name: SITE_CONFIG.tailorName,
    jobTitle: "Master Ladies Tailor",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONFIG.address.street,
    addressLocality: SITE_CONFIG.address.city,
    addressRegion: SITE_CONFIG.address.stateCode,
    postalCode: SITE_CONFIG.address.postalCode,
    addressCountry: SITE_CONFIG.address.countryCode,
  },
  areaServed: SITE_CONFIG.areasServed.map((area) => ({
    "@type": "Place",
    name: area,
  })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:30",
      closes: "20:00",
    },
  ],
  sameAs: [`https://wa.me/${SITE_CONFIG.whatsappNumber}`],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-amber-50 font-sans text-[#29161b] antialiased selection:bg-rose-900 selection:text-amber-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <StoreProvider>
          <BoutiquePreloader />
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
