import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { EssayFrontmatter } from "./frontmatter";

const essaysDirectory = path.join(process.cwd(), "content/essays");

export type Essay = {
  slug: string;
  title: string;
  date: string;
  description: string;
  oldPath?: string;
  image?: string;
  imageAlt?: string;
  tags?: string[];
  continuation?: EssayFrontmatter["continuation"];
  content: string;
};

export type EssayMeta = Omit<Essay, "content">;

export function getAllEssays(): EssayMeta[] {
  const fileNames = fs.readdirSync(essaysDirectory);
  const essays = fileNames
    .filter((name) => name.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(essaysDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);
      const meta = data as EssayFrontmatter;

      return {
        slug,
        title: meta.title || slug,
        date: meta.date || "2020-01-01",
        description: meta.description || "",
        oldPath: meta.oldPath,
        image: meta.image,
        imageAlt: meta.imageAlt,
        tags: meta.tags,
        continuation: meta.continuation,
      };
    });

  return essays.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getEssayBySlug(slug: string): Essay | null {
  const fullPath = path.join(essaysDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const meta = data as EssayFrontmatter;

  return {
    slug,
    title: meta.title || slug,
    date: meta.date || "2020-01-01",
    description: meta.description || "",
    oldPath: meta.oldPath,
    image: meta.image,
    imageAlt: meta.imageAlt,
    tags: meta.tags,
    continuation: meta.continuation,
    content,
  };
}

export function getAllEssaySlugs(): string[] {
  const fileNames = fs.readdirSync(essaysDirectory);
  return fileNames
    .filter((name) => name.endsWith(".md"))
    .map((name) => name.replace(/\.md$/, ""));
}

export function getRelatedEssays(slug: string, limit = 3): EssayMeta[] {
  const all = getAllEssays();
  const current = all.find((e) => e.slug === slug);
  const candidates = all.filter(
    (e) => e.slug !== slug && e.slug !== current?.continuation?.slug
  );
  if (!current?.tags?.length) return candidates.slice(0, limit);

  const scored = candidates
    .map((e) => {
      const shared = (e.tags || []).filter((t) => current.tags!.includes(t)).length;
      return { essay: e, score: shared };
    })
    .sort((a, b) => b.score - a.score || new Date(b.essay.date).getTime() - new Date(a.essay.date).getTime());

  return scored.slice(0, limit).map((s) => s.essay);
}
