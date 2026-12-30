import { getPageContent } from "@/lib/pages";
import { profile } from "@/lib/profile";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { EssayFrontmatter } from "@/lib/frontmatter";

export function GET() {
  const sections: string[] = [];

  sections.push(`# Andy Sparks — Full Content

> ${profile.description}

---`);

  const about = getPageContent("about");
  if (about) {
    const text = about.content
      .replace(/<small[^>]*>.*?<\/small>/g, "")
      .replace(/<h2[^>]*>(.*?)<\/h2>/g, "### $1");
    sections.push(`## About\n\n${text.trim()}`);
  }

  const bio = getPageContent("media-bio");
  if (bio) sections.push(`### Media bio\n\n${bio.content.trim()}`);

  const coachingPath = path.join(process.cwd(), "content/pages/coaching.md");
  if (fs.existsSync(coachingPath)) {
    const { content } = matter(fs.readFileSync(coachingPath, "utf8"));
    const text = content.replace(/<\/?div[^>]*>|<LibraryPhoto \/>/g, "")
      .replace(/<h3>(.*?)<\/h3>/g, "### $1").replace(/\n{3,}/g, "\n\n");
    sections.push(`## Coaching\n\n${text.trim()}`);
  }

  const logisticsPath = path.join(process.cwd(), "content/pages/coaching-logistics.md");
  if (fs.existsSync(logisticsPath)) {
    const { content } = matter(fs.readFileSync(logisticsPath, "utf8"));
    sections.push(`## Coaching Logistics\n\n${content.trim()}`);
  }

  const essaysDir = path.join(process.cwd(), "content/essays");
  const files = fs.readdirSync(essaysDir).filter((f) => f.endsWith(".md"));

  const essays = files
    .map((file) => {
      const raw = fs.readFileSync(path.join(essaysDir, file), "utf8");
      const { data, content } = matter(raw);
      const meta = data as EssayFrontmatter;
      return {
        title: meta.title || file.replace(/\.md$/, ""),
        date: meta.date || "",
        description: meta.description || "",
        content: content.trim(),
        slug: file.replace(/\.md$/, ""),
      };
    })
    .sort((a, b) => (a.date > b.date ? -1 : 1));

  sections.push(`## Essays\n`);

  for (const essay of essays) {
    const dateLine = essay.date
      ? `*Published: ${essay.date}*\n`
      : "";
    sections.push(
      `### ${essay.title}\n\n${dateLine}${essay.content}\n\n---`
    );
  }

  sections.push(`## Links

- Homepage: https://andysparks.co
- Coaching: https://andysparks.co/coaching
- Coaching logistics (fees, availability, cancellations): https://andysparks.co/coaching/logistics
- About: https://andysparks.co/about
- Essays: https://andysparks.co/essays
- Contact: https://andysparks.co/contact
- Management Craft: https://managementcraft.co
- LinkedIn: https://www.linkedin.com/in/andyjsparks/
- X/Twitter: https://x.com/andysparks`);

  const body = sections.join("\n\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
