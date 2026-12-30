"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, currentSection } from "./navigation";

export function MobileNav() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const open = openPath !== null && openPath === pathname;

  // Close on click outside
  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setOpenPath(null);
      }
    }
    document.addEventListener("pointerdown", handleClick);
    return () => document.removeEventListener("pointerdown", handleClick);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenPath(null);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <div className="mobile-nav" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpenPath(null);
    }}>
      <button
        ref={buttonRef}
        className="mobile-nav-toggle"
        onClick={() => setOpenPath(open ? null : pathname)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        <span className="mobile-nav-icon" data-open={open}>
          <span />
          <span />
        </span>
      </button>
      <div
        ref={menuRef}
        inert={!open}
        className="mobile-nav-menu"
        data-open={open}
      >
        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={link.href} aria-current={currentSection(pathname, link.href)} onClick={() => setOpenPath(null)}>
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
