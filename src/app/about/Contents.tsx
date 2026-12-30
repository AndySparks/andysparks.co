"use client";
import { useEffect, useState } from "react";

export function Contents({ stories }: {
  stories: { id: string; title: string }[];
}) {
  const [active, setActive] = useState(stories[0].id);
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".mag")!;
    const sections = stories.map(s => document.getElementById(s.id)!);
    // Keep the point of departure on this history entry, including deep links.
    function remember() {
      history.replaceState({ ...history.state, aboutY: window.scrollY }, "");
    }
    function follow() {
      const target = document.getElementById(location.hash.slice(1));
      const story = sections.find(section => section === target);
      if (story) {
        root.setAttribute("data-story", story.id);
        setActive(story.id);
      } else if (!root.hasAttribute("data-story") || !target) {
        root.setAttribute("data-story", sections[0].id);
        setActive(sections[0].id);
      }
      for (const section of sections) {
        const hidden = section.id !== root.getAttribute("data-story");
        if (hidden) section.querySelector<HTMLDialogElement>("dialog[open]")?.close();
        section.toggleAttribute("data-hidden", hidden);
      }
      if (typeof history.state?.aboutY === "number") {
        window.scrollTo(0, history.state.aboutY);
      } else if (target) {
        target.scrollIntoView();
        if (story) story.focus({ preventScroll: true });
      }
    }
    const nav = root.querySelector("nav")!;
    function measure() {
      root.style.setProperty("--nav-height", nav.getBoundingClientRect().height + "px");
    }
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(nav);
    follow();
    window.addEventListener("pagehide", remember);
    window.addEventListener("hashchange", follow);
    return () => {
      observer.disconnect();
      window.removeEventListener("pagehide", remember);
      window.removeEventListener("hashchange", follow);
    };
  }, [stories]);
  return <nav id="sections" tabIndex={-1} aria-label="About Andy" className="mag-nav">
    {stories.map(s => <a key={s.id} href={"#"+s.id} aria-current={active === s.id ? "location" : undefined}>{s.title}</a>)}
  </nav>;
}
