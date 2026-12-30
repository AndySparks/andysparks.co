import { sharing } from "@/lib/sharing";
import { Signup } from "@/components/Signup";
import Link from "next/link";
import { Container } from "@/components/Container";
import "../../styles/static-page.css";
import "../../styles/newsletter.css";

export const metadata = {
  title: "Essays by Andy",
  description: "Get new essays by Andy Sparks by email, or browse the archive.",
  ...sharing("/newsletter", "newsletter"),
};

export default function NewsletterPage() {
  return (
    <section className="static-page">
      <Container wide>
        <h1>Essays by Andy</h1>
        <div className="static-page-content newsletter-body">
          <p>I write about things like making friends at work and figuring out when to quit. If you’d like to hear from me when I publish a new essay, leave your email here.</p>
          <Signup />
          <p className="newsletter-sample">
            Want a sample? Read <Link href="/essays/the-compound-interest-of-books">The Compound Interest of Books</Link> or <Link href="/essays">browse the archive</Link>.
          </p>
        </div>
      </Container>
    </section>
  );
}
