import { coachingPhoto } from "@/lib/coaching-photo";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPageContent } from "@/lib/pages";
import { Photos } from "./Photos";
import { Contents } from "./Contents";
import "@/styles/static-page.css";
import "./magazine.css";

function chapters() {
  const [intro, ...parts] = getPageContent("about")!.content.split(/(?=<h2 id=")/);
  const stories = parts.map(part => {
    const [heading, id, title] = part.match(/^<h2 id="([^"]+)">([^<]+)<\/h2>/)!;
    return { id, title, body: part.slice(heading.length).trim() };
  });
  return { intro: intro.trim(), stories };
}

function ReadingList() {
  return <aside className="mag-reading" aria-label="Selected essays">
    <h3>Selected essays</h3>
    {[
      ["The Awkward Adolescence of Ambition", "the-awkward-adolescence-of-ambition", "2025"],
      ["The Compound Interest of Books", "the-compound-interest-of-books", "2025"],
      ["The Next Chapter of My Career", "the-next-chapter-of-my-career", "2020"],
      ["Keepers", "keepers", "2019"],
    ].map(([title, slug, year]) =>
      <a key={slug} href={"/essays/"+slug}><span>{title}</span><small>{year}</small></a>
    )}
  </aside>;
}

function NextEssay({ id, title }: { id: string; title: string }) {
  const lastWord = title.lastIndexOf(" ") + 1;
  return <a className="mag-next" href={"#" + id}>
    <span className="continue-label">Next essay</span>
    <span className="continue-text">{title.slice(0, lastWord)}<span className="continue-tail">
      {title.slice(lastWord)}<span aria-hidden="true">→</span>
    </span></span>
  </a>;
}

export function Magazine() {
  const { intro, stories } = chapters();
  return (
    <div className="mag mag-feature">
      <section className="mag-cover" id="intro">
        <h1>What do you do?</h1>
        <figure>
          <Image src="/images/about-photo.jpg" width={640} height={800} alt="Andy Sparks" loading="eager" />
          <figcaption>Shotwell’s Saloon, San Francisco.
            <a className="mag-jump" href="#sections">Sections ↓</a>
          </figcaption>
        </figure>
        <div className="static-page-content mag-intro"><MDXRemote source={intro} /></div>
      </section>
      <div className="mag-layout">
        <Contents stories={stories.map(({ id, title }) => ({ id, title }))} />
        <div className="mag-stories">
          {stories.map(({ id, title, body }, i) => {
            const next = stories[i + 1];
            return <article key={id} id={id} tabIndex={-1} aria-labelledby={id+"-title"}>
              <h2 id={id+"-title"}>{title}</h2>
              <div className="static-page-content mag-copy">
                <MDXRemote source={body} />
              </div>
              <div className="mag-side">
                {id === "writing" ? <ReadingList /> : <Photos story={id} call={coachingPhoto} />}
              </div>
              {next && <NextEssay id={next.id} title={next.title} />}
            </article>;
          })}
        </div>
      </div>
      <div className="mag-end static-page-content">
        <p>If you’d like to <a href="/contact">get in touch</a>, I’d love to hear from you.</p>
        <a href="/media">Interviews, bio and headshot</a>
      </div>
    </div>
  );
}
