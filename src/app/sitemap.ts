import type { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { EssayFrontmatter } from "@/lib/frontmatter";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://andysparks.co";

  const essaysDir = path.join(process.cwd(), "content/essays");
  const files = fs.readdirSync(essaysDir).filter((f) => f.endsWith(".md"));

  const essayPages: MetadataRoute.Sitemap = files.map((file) => {
    const content = fs.readFileSync(path.join(essaysDir, file), "utf8");
    const { data } = matter(content);
    const meta = data as EssayFrontmatter;
    const slug = file.replace(/\.md$/, "");
    const date = meta.date ? new Date(meta.date) : undefined;

    return {
      url: `${baseUrl}/essays/${slug}`,
      lastModified: date,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    };
  });

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "monthly", priority: 1.0 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/teaching`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/coaching`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/coaching/logistics`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/coaching/kick-off`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${baseUrl}/essays`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/contact`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${baseUrl}/media`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/newsletter`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${baseUrl}/legal`, changeFrequency: "yearly", priority: 0.3 },
  ];

  return [...staticPages, ...essayPages];
}
