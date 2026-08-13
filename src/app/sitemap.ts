import type { MetadataRoute } from "next";
import { services } from "@/lib/content/services";
import { posts } from "@/lib/content/blog";
import { site } from "@/lib/site";
import { landings } from "@/lib/content/landings";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = ["", "/servicios", "/blog", "/contacto"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${site.url}/servicios/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const postRoutes = posts.map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    lastModified: new Date(p.dateISO),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  const landingRoutes = landings.map((page) => ({
    url: `${site.url}/${page.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...landingRoutes, ...serviceRoutes, ...postRoutes];
}
