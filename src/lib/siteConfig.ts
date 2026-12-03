const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://silaistudio.in")
).replace(/\/+$/, "");

export const SITE_CONFIG = {
  brandName: "Silai Studio",
  fullBrandName: "Silai Studio by Uma Joshi",
  tailorName: "Uma Joshi",
  tagline: "Handcrafted Indian Suits & Master Ladies Tailoring",
  description:
    "Shop curated Anarkali, Patiala, Sharara, and Straight Indian suits or book bespoke ladies' tailoring, bridal blouse stitching, and alterations with master tailor Uma Joshi in Lajpat Nagar, Sahibabad, Ghaziabad (UP 201005).",
  siteUrl: resolvedSiteUrl,
  ogImage: {
    path: "/og-image.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Uma Joshi holding an embroidered Indian suit at Silai Studio in Lajpat Nagar, Sahibabad, Ghaziabad",
  },
  phoneDisplay: "+91 89201 27324",
  whatsappNumber: "918920127324",
  address: {
    street: "Lajpat Nagar, Sahibabad",
    city: "Ghaziabad",
    state: "Uttar Pradesh",
    stateCode: "UP",
    postalCode: "201005",
    country: "India",
    countryCode: "IN",
    full: "Lajpat Nagar, Sahibabad, Ghaziabad, UP 201005, India",
  },
  hours: {
    regular: "Tue – Sun: 10:30 AM – 8:00 PM",
    monday: "Monday: Bridal & Custom Appointments Only",
  },
  areasServed: [
    "Lajpat Nagar",
    "Sahibabad",
    "Ghaziabad",
    "Rajendra Nagar",
    "Shalimar Garden",
    "Vaishali",
    "Indirapuram",
  ],
} as const;

export function getOgImageUrl() {
  return `${SITE_CONFIG.siteUrl}${SITE_CONFIG.ogImage.path}`;
}

export function buildOgImages(alt: string = SITE_CONFIG.ogImage.alt) {
  const url = getOgImageUrl();
  return [
    {
      url,
      ...(url.startsWith("https://") ? { secureUrl: url } : {}),
      width: SITE_CONFIG.ogImage.width,
      height: SITE_CONFIG.ogImage.height,
      type: SITE_CONFIG.ogImage.type,
      alt,
    },
  ];
}
