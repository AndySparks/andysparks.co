"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";
import "../styles/header.css";
import { NAV_LINKS, currentSection } from "./navigation";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <Container wide>
        <div className="site-header-inner">
          <Link href="/" className="site-header-name">
            Andy Sparks
          </Link>
          <nav aria-label="Main" className="site-header-nav">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} aria-current={currentSection(pathname, link.href)}>
                {link.label}
              </Link>
            ))}
          </nav>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
