import { CookieSettings } from "./CookieConsent";
import { BayFlight } from "./BayFlight";
import Image from "next/image";
import { FooterSignup } from "./Signup";
import Link from "next/link";
import { Container } from "./Container";
import "../styles/footer.css";
import { NAV_LINKS } from "./navigation";

const OTHER_LINKS = [
  { href: "/contact", label: "Contact" },
  { href: "/media", label: "Media" },
  { href: "/legal", label: "Legal" },
];

const SOCIAL_LINKS = [
  { href: "https://x.com/andysparks", label: "X" },
  { href: "https://www.linkedin.com/in/andyjsparks/", label: "LinkedIn" },
  {
    href: "https://www.goodreads.com/author/show/20464942.Andy_Sparks",
    label: "Goodreads",
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <Container wide>
        <div className="site-footer-inner">
          <FooterSignup />

          <nav className="site-footer-links" aria-label="Footer">
            <div>
              {NAV_LINKS.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
            </div>
            <div>
              {OTHER_LINKS.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
              {process.env.VERCEL_ENV === "production" && <CookieSettings />}
            </div>
            <div>
              {SOCIAL_LINKS.map(({ href, label }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
              ))}
            </div>
          </nav>
        </div>
      </Container>
      <div className="library-bay">
        <BayFlight />
        <Image
          src="/images/library-bay.webp"
          width={1536}
          height={1024}
          unoptimized
          alt=""
        />
      </div>
    </footer>
  );
}
