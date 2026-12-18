import type { MetadataRoute } from "next";

const BASE = "https://portfolio.selimreza.cloud";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/resume`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
