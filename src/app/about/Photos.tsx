"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";

const groups: Record<string, string[]> = {
  "how-i-got-here": ["mattermark", "dolores", "book"],
  coaching: ["call"],
  teaching: ["lectern", "wedding"],
  library: ["books", "cutter", "scanner"],
  "side-quests": ["street"],
};

type Photo = {
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
};

const archive: Record<string, Photo> = {
  dolores: { src: "essays/dolores-in-the-morn.jpg", width: 759, height: 388, caption: "Dolores Park, San Francisco.", alt: "The city skyline beyond the sloping lawn at Dolores Park." },
  book: { src: "essays/life-update-april-2021.jpeg", width: 4032, height: 3024, caption: "The Holloway Guide in print, 2021.", alt: "A copy of The Holloway Guide to Raising Venture Capital on my desk." },
  lectern: { src: "about/teaching.jpg", width: 1536, height: 2048, caption: "At the lectern.", alt: "Andy speaking into a microphone at a clear lectern." },
  street: { src: "essays/flyover-country.png", width: 1600, height: 768, caption: "A brick street lined with houses.", alt: "A tree shades brick houses and a sidewalk in autumn." },
  wedding: { src: "about/wedding.jpg", width: 2302, height: 1537, caption: "Nils officiating our wedding in Crete.", alt: "Nils stands between Kate and Andy, reading into a microphone outside a chapel." },
  mattermark: { src: "about/mattermark.jpg", width: 1086, height: 724, caption: "The Mattermark office.", alt: "A long desk crowded with monitors, laptops and bottles between racks of clothes." },
  books: { src: "about/books.jpg", width: 1024, height: 768, caption: "Books waiting to be scanned.", alt: "Stacks of unbound books fill the floor and counter beside the sofa." },
  cutter: { src: "about/cutter.jpg", width: 1024, height: 768, caption: "The cutting mat and spine cutter.", alt: "A knife and guillotine on a green cutting mat, with strips of bindings alongside." },
  scanner: { src: "about/scanner.jpg", width: 1024, height: 768, caption: "The scanner at work.", alt: "Loose pages feed through a desktop scanner beside piles of paper." },
};

function Picture({ photo, large = false }: { photo: Photo; large?: boolean }) {
  const { src, alt, width, height } = photo;
  return <Image src={`/images/${src}`} alt={alt} width={width} height={height}
    sizes={large ? "94vw" : "(max-width: 900px) 90vw, 500px"} unoptimized={src.startsWith("about/")} />;
}

export function Photos({ story, call }: { story: string; call: Photo }) {
  const photos: Record<string, Photo> = { ...archive, call };
  const names = groups[story];
  const [photo, setPhoto] = useState(names[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  return <div className="photo-set">
    {names.map(name => <figure key={name}>
      <a href={`/images/${photos[name].src}`} aria-label={`Enlarge photograph. ${photos[name].caption}`}
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          setPhoto(name);
          dialog.current?.showModal();
        }}>
        <Picture photo={photos[name]} />
      </a>
      <figcaption>{name === "street"
        ? <><Link href="/essays/this-is-the-work">This is the Work</Link> tells the story of the two houses that got me thinking about renovating one.</>
        : photos[name].caption}</figcaption>
    </figure>)}
    <dialog ref={dialog} aria-label="Enlarged photograph" onClick={event => {
      if (event.target === event.currentTarget) dialog.current?.close();
    }}>
      <Picture photo={photos[photo]} large />
      <div><span>{photos[photo].caption}</span>
        <button type="button" onClick={() => dialog.current?.close()}>Close ×</button>
      </div>
    </dialog>
  </div>;
}
