import { coachingPhoto } from "@/lib/coaching-photo";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { PageContent } from "@/lib/pages";
import "./profile.css";

const photos = {
  call: coachingPhoto,
  office: { src: "about/mattermark.jpg", width: 1086, height: 724, caption: "The Mattermark office.", alt: "A long desk crowded with monitors and laptops between racks of clothes." },
  books: { src: "about/books.jpg", width: 1024, height: 768, caption: "Books waiting to be scanned.", alt: "Stacks of unbound books on the floor and counter beside the sofa." },
};

const chapters: Record<string, { id: string; label?: string; photo?: keyof typeof photos }> = {
  "Who I like working with": { id: "who", photo: "office" },
  "How I coach": { id: "how" },
  "On giving advice": { id: "advice", label: "Advice" },
  "Working together over time": { id: "over-time", label: "Over time" },
  "Getting started": { id: "getting-started" },
};

function Photograph({ name }: { name: keyof typeof photos }) {
  const photo = photos[name];
  return (
    <figure>
      <div className="profile-frame">
        <Image
          src={`/images/${photo.src}`}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          unoptimized
          loading={name === "call" ? "eager" : "lazy"}
        />
      </div>
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}

export function CoachingProfile({ page }: { page: PageContent }) {
  const [intro, ...sections] = page.content.split(/^## /m);
  const stories = sections.map(section => {
    const title = section.split("\n", 1)[0].trim();
    const chapter = chapters[title];
    if (!chapter) throw new Error(`Missing coaching chapter for ${title}`);
    // Each client testimonial follows the essay it accompanies.
    const [body, ...quotes] = section.slice(title.length).trim().split(/\n\n(?=> )/);
    return { ...chapter, title, body, quote: quotes.join("\n\n") };
  });

  return (
    <div className="coaching-profile coaching-content">
      <div className="profile-cover">
        <div className="static-page-content">
          <h1>{page.title}</h1>
          <MDXRemote source={intro} />
          <div className="profile-actions">
            <Link href="/coaching/logistics">Fees and logistics</Link>
            <Link href="/contact">Free 45-minute consultation →</Link>
          </div>
        </div>
        <Photograph name="call" />
      </div>
      <nav id="chapters" tabIndex={-1} className="profile-index" aria-label="Coaching chapters">
        {stories.map(({ id, label, title }) => (
          <a key={id} href={`#${id}`}>{label ?? title}</a>
        ))}
      </nav>
      {stories.map(({ id, title, body, photo, quote }) => (
        <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-heading`} className="profile-chapter">
          <div className="profile-prose static-page-content">
            <h2 id={`${id}-heading`}>{title}</h2>
            <MDXRemote source={body} components={{ LibraryPhoto: () => <Photograph name="books" /> }} />
          </div>
          {(photo || quote) && (
            <aside>
              {photo && <Photograph name={photo} />}
              {quote && <MDXRemote source={quote} />}
            </aside>
          )}
          {(id === "how" || id === "advice") && (
            <a className="profile-return" href="#chapters">Back to chapters ↑</a>
          )}
        </section>
      ))}
    </div>
  );
}
