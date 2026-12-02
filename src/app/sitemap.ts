import type { MetadataRoute } from "next";
import { connectDB } from "@/lib/db";
import Suit from "@/models/Suit";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.siteUrl}/book`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  try {
    await connectDB();
    const suits = await Suit.find({}, { _id: 1, updatedAt: 1 }).lean();
    const suitRoutes: MetadataRoute.Sitemap = suits.map((s) => ({
      url: `${SITE_CONFIG.siteUrl}/suits/${String(s._id)}`,
      lastModified: s.updatedAt ? new Date(s.updatedAt) : new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    }));
    return [...staticRoutes, ...suitRoutes];
  } catch {
    return staticRoutes;
  }
}
