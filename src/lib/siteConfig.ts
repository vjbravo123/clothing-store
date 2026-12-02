export const SITE_CONFIG = {
  brandName: "Silai Studio",
  fullBrandName: "Silai Studio by Uma Joshi",
  tailorName: "Uma Joshi",
  tagline: "Handcrafted Indian Suits & Master Ladies Tailoring",
  description:
    "Shop curated Anarkali, Patiala, Sharara, and Straight Indian suits or book bespoke ladies' tailoring, bridal blouse stitching, and alterations with master tailor Uma Joshi in Lajpat Nagar, Sahibabad, Ghaziabad (UP 201005).",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://silaistudio.in",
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
