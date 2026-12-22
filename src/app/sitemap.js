import { getBlogPosts } from "@/lib/blogs";
import { getSiteUrl } from "@/lib/siteUrl";
import { localeConfig, supportedLocales } from "@/lib/homeLocales";

export default async function sitemap() {
  const siteUrl = getSiteUrl();
  const lastModified = new Date().toISOString().slice(0, 10);
  const blogPosts = await getBlogPosts();
  const localizedHomepages = supportedLocales
    .filter((locale) => locale !== "us")
    .map((locale) => ({
      url: new URL(localeConfig[locale].path, siteUrl).toString(),
      lastModified,
      priority: 0.9,
    }));

  return [
    {
      url: new URL("/", siteUrl).toString(),
      lastModified,
      priority: 1,
    },
    ...localizedHomepages,
    ...["/blog", "/privacy-policy", "/terms-and-conditions"].map((path) => ({
      url: new URL(path, siteUrl).toString(),
      lastModified,
      priority: 0.7,
    })),
    ...blogPosts.map((post) => ({
      url: new URL(`/blog/${post.slug}`, siteUrl).toString(),
      lastModified: post.dateTime ? post.dateTime.slice(0, 10) : lastModified,
      priority: 0.8,
    })),
  ];
}
