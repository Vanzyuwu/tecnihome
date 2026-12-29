import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/whatsapp";

/** Los buscadores pueden leer todo, menos el panel y las rutas internas (tarea 4.5). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/auth", "/api"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
