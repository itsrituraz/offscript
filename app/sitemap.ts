import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { SITE, TOPICS, slugify } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();

  const postRoutes = posts.map((post) => ({
    url: `${SITE}/writings/${post.slug}`,
    lastModified: new Date(post.date).toISOString(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const activeTopics = TOPICS.filter((t) => posts.some((p) => p.topic === t));
  const topicRoutes = activeTopics.map((topic) => ({
    url: `${SITE}/topics/${slugify(topic)}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: 0.65,
  }));

  const staticRoutes = [
    { path: "", priority: 1.0, freq: "daily" as const },
    { path: "/writings", priority: 0.9, freq: "daily" as const },
    { path: "/topics", priority: 0.7, freq: "weekly" as const },
    { path: "/archive", priority: 0.7, freq: "weekly" as const },
    { path: "/about", priority: 0.8, freq: "monthly" as const },
    { path: "/search", priority: 0.5, freq: "monthly" as const },
  ].map((r) => ({
    url: `${SITE}${r.path}`,
    lastModified: new Date().toISOString(),
    changeFrequency: r.freq,
    priority: r.priority,
  }));

  return [...staticRoutes, ...postRoutes, ...topicRoutes];
}
