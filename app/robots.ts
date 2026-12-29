import type { MetadataRoute } from "next";

// Wajib untuk output: "export" (static build)
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://certify.my.id/sitemap.xml", // Nanti sesuaikan dengan domain .my.id milikmu
  };
}