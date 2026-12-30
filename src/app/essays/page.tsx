import { sharing } from "@/lib/sharing";
import { Container } from "@/components/Container";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { getAllEssays } from "@/lib/essays";
import Link from "next/link";
import "../../styles/essays.css";

export const metadata = {
  title: "Essays on Friendship, Work & Starting Companies",
  description:
    "Andy Sparks on finding friends, building companies, and figuring out what makes work worth doing.",
  ...sharing("/essays", "essays"),
};

// Only A1 pieces selected by Andy. Keep external work out of local essay routes.
const managementCraft = [
  { title: "Defining Roles", slug: "defining-roles", date: "2026-07-14" },
  { title: "Turning Whispers into Standards", slug: "turning-whispers-into-standards", date: "2026-07-08" },
  { title: "Knowing What Great Looks Like", slug: "knowing-what-great-looks-like", date: "2026-06-17" },
].map(({ title, slug, date }) => ({
  title, date, href: `https://www.managementcraft.co/competencies/${slug}`,
  publication: "Management Craft",
}));

export default function EssaysPage() {
  const local = getAllEssays().map(({ title, slug, date }) => ({
    title, date, href: `/essays/${slug}`, publication: null,
  }));
  const essays = [...local, ...managementCraft].sort((a, b) => b.date.localeCompare(a.date));
  const years = [...new Set(essays.map(({ date }) => date.slice(0, 4)))];

  return (
    <section className="essays-page">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://andysparks.co" },
          { name: "Essays", url: "https://andysparks.co/essays" },
        ]}
      />
      <Container wide>
        <h1>Essays</h1>

        <p className="essay-intro">
          If you’re thinking about quitting something, try{" "}
          <Link href="/essays/the-awkward-adolescence-of-ambition">The Awkward Adolescence of Ambition</Link>.
          If you’ve made some of your closest friends at work,{" "}
          <Link href="/essays/keepers">Keepers</Link>.
          And if you need an excuse to buy another book,{" "}
          <Link href="/essays/the-compound-interest-of-books">The Compound Interest of Books</Link>.{" "}
          <Link href="/newsletter">Get new essays by email →</Link>
        </p>

        {years.map((year) => (
          <section className="archive-year" key={year}>
            <h2>{year}</h2>
            <ul>
              {essays.filter((essay) => essay.date.startsWith(year)).map((essay) => (
                <li key={essay.href}>
                  <Link href={essay.href}>
                    <span>
                      {essay.title}
                      {essay.publication && (
                        <span className="archive-publication">
                          {essay.publication} <span aria-hidden="true">↗</span>
                        </span>
                      )}
                    </span>
                    <time dateTime={essay.date}>
                      {new Date(essay.date).toLocaleDateString("en-US", {
                        month: "short", day: "numeric", timeZone: "UTC",
                      })}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Container>
    </section>
  );
}
