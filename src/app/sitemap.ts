import type { MetadataRoute } from "next";

const BASE = "https://argoshellas.rs";
const routes = ["", "/real-estate", "/maloprodaja-veleprodaja", "/horeca", "/impex", "/kontakt"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((r) => ({
    url: `${BASE}/sr${r}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
}
