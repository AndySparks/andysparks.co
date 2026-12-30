import { sharing } from "@/lib/sharing";
import Image from "next/image";
import { profile } from "@/lib/profile";
import { getEssayBySlug } from "@/lib/essays";
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import "../styles/home.css";

export const metadata: Metadata = {
  ...sharing("/", "home"),
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Andy Sparks",
  url: "https://andysparks.co",
  jobTitle: ["Writer", "Teacher", "Executive Coach"],
  description: profile.description,
  sameAs: [
    "https://x.com/andysparks",
    "https://www.linkedin.com/in/andyjsparks/",
    "https://www.goodreads.com/author/show/20464942.Andy_Sparks",
  ],
  knowsAbout: [
    "Executive Coaching",
    "Startup Leadership",
    "Founder Psychology",
    "Management",
    "Company Building",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Andy Sparks",
  url: "https://andysparks.co",
};

const selections = [
  {
    slug: "the-compound-interest-of-books",
    note: "A defense of buying more books than I can possibly read.",
  },
  {
    slug: "the-awkward-adolescence-of-ambition",
    note: "I’d been writing since middle school. What took me so long to call myself a writer?",
  },
];

export default function Home() {
  return (
    <Container wide className="home">
      <JsonLd data={personSchema} />
      <JsonLd data={websiteSchema} />
      <section className="home-intro">
        <div className="home-copy">
          <h1>Hi, I’m Andy.</h1>
          <p>
            I{" "}
            <Link href="/coaching">coach founders and CEOs</Link> and{" "}
            <Link href="/teaching">teach entrepreneurship</Link> at Ohio State.
          </p>
          <p>
            I co-founded Mattermark and Holloway and wrote{" "}
            <a href="https://www.holloway.com/g/venture-capital/about">
              The Holloway Guide to Raising Venture Capital
            </a>. I also write <Link href="/essays">essays</Link>, buy too many books,
            and am working on my first novel.
          </p>
          <Link className="more" href="/about">More about me <span aria-hidden="true">→</span></Link>
        </div>
        <Image
          className="home-portrait"
          src="/images/goose.jpg"
          alt="Andy smiling in aviator sunglasses and a flight suit with a Goose patch, holding a glass of wine."
          width={768}
          height={1024}
          priority
          unoptimized
        />
      </section>
      <section className="home-reading">
        <div className="reading-heading">
          <h2>Selected essays</h2>
          <Link className="more" href="/essays">All essays <span aria-hidden="true">→</span></Link>
        </div>
        {selections.map(({ slug, note }) => {
          const essay = getEssayBySlug(slug);
          if (!essay) throw new Error(`Missing homepage essay: ${slug}`);
          return (
            <article key={slug}>
              <time dateTime={essay.date}>{new Date(essay.date).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })}</time>
              <h3><Link href={`/essays/${slug}`}>{essay.title}</Link></h3>
              <p>{note}</p>
            </article>
          );
        })}
      </section>
    </Container>
  );
}
