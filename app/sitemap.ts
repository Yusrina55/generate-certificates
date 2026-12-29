import type { MetadataRoute } from "next";

// Wajib untuk output: "export" (static build)
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://certify.my.id/", // Nanti sesuaikan dengan domain .my.id milikmu
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}