import type { MetadataRoute } from "next";
import { SITE_URL } from "@/conteudo/carregar";

// Sob output: export a rota precisa ser explicitamente estática.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
  ];
}
