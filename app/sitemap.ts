import type { MetadataRoute } from "next";
import { CLINIC, SERVICES } from "@/lib/clinic-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/servicios",
    "/agendar",
    "/consulta-online",
    "/nosotros",
    "/contacto",
  ].map((route) => ({
    url: `${CLINIC.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" || route === "/agendar" ? 1 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${CLINIC.siteUrl}/servicios/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...serviceRoutes];
}