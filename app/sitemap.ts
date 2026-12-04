import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://theali.app"
  const routes = [
    { path: "/", priority: 1, changeFrequency: "monthly" as const },
    { path: "/#work", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/#approach", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/#capabilities", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/#background", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/#contact", priority: 0.7, changeFrequency: "yearly" as const },
  ]
  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
