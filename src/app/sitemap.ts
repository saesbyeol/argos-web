import type { MetadataRoute } from "next";
import { SUPPORTED_LOCALES } from "@/lib/utils";

const BASE = "https://argoshellas.rs";
const routes = ["", "/real-estate", "/maloprodaja-veleprodaja", "/horeca", "/impex", "/kontakt"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return SUPPORTED_LOCALES.flatMap((locale) =>
    routes.map((r) => ({
      url: `${BASE}/${locale}${r}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: r === "" ? 1 : 0.7,
    })),
  );
}
