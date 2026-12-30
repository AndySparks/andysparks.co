import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { getEssayBySlug, getAllEssaySlugs, getRelatedEssays } from "@/lib/essays";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import "../../../styles/essay.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = getAllEssaySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);
  if (!essay) return {};

  const images = essay.image ? [{ url: essay.image, alt: essay.imageAlt ?? essay.title }] : ["/share/essays.jpg"];
  return {
    title: essay.title,
    description: essay.description,
    alternates: {
      canonical: `/essays/${slug}`,
    },
    twitter: { card: "summary_large_image", site: "@andysparks", images },
    openGraph: {
      url: `/essays/${slug}`,
      siteName: "Andy Sparks",
      title: essay.title,
      description: essay.description,
      type: "article",
      publishedTime: essay.date,
      images,
    },
  };
}

export default async function EssayPage({ params }: Props) {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);

  if (!essay) {
    notFound();
  }

  const related = getRelatedEssays(slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: essay.title,
    description: essay.description,
    datePublished: essay.date,
    url: `https://andysparks.co/essays/${slug}`,
    ...(essay.image ? { image: `https://andysparks.co${essay.image}` } : {}),
    author: {
      "@type": "Person",
      name: "Andy Sparks",
      url: "https://andysparks.co",
    },
    publisher: {
      "@type": "Person",
      name: "Andy Sparks",
      url: "https://andysparks.co",
    },
  };

  return (
    <section className="essay-page">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://andysparks.co" },
          { name: "Essays", url: "https://andysparks.co/essays" },
          { name: essay.title, url: `https://andysparks.co/essays/${slug}` },
        ]}
      />
      <JsonLd data={articleSchema} />
      <Container prose>
        <Link href="/essays" className="essay-back">
          &larr; Essays
        </Link>
        <header className="essay-header">
          <h1 className="essay-title">{essay.title}</h1>
          <div className="essay-date">
            {new Date(essay.date).toLocaleDateString("en-US", {
              timeZone: "UTC",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
          {essay.image && (
            <div className="essay-hero-image">
              <Image
                src={essay.image}
                alt={essay.imageAlt || essay.title}
                width={1200}
                height={800}
                sizes="(max-width: 720px) 92vw, 640px"
                style={{ width: "100%", height: "auto" }}
                priority
              />
            </div>
          )}
        </header>

        <div className="essay-content">
          <MDXRemote source={essay.content} />
        </div>

        {slug === "the-compound-interest-of-books" && (
          <p className="essay-continuation">
            In 2026, I <Link href="/about#library">scanned more than 500 of my books</Link> so I could ask them questions.
          </p>
        )}
        {slug === "the-awkward-adolescence-of-ambition" && (
          <p className="essay-continuation">
            For more on how I got here, <Link href="/about#writing">a story about writing and a walk up Fifth Avenue</Link>.
          </p>
        )}
        {slug === "keepers" && (
          <p className="essay-continuation">
            One of the friends I made in college <Link href="/about#teaching">ended up officiating our wedding</Link>.
          </p>
        )}
        {essay.continuation && (
          <p className="essay-continuation">
            {essay.continuation.when} ·{" "}
            <Link href={`/essays/${essay.continuation.slug}`}>
              {essay.continuation.label}
            </Link>
          </p>
        )}

        {related.length > 0 && (
          <nav className="essay-related">
            <h2>Keep reading</h2>
            <ul>
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/essays/${r.slug}`}>{r.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>
    </section>
  );
}
