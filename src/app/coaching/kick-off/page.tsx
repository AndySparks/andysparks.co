import { sharing } from "@/lib/sharing";
import { Container } from "@/components/Container";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { getPageContent } from "@/lib/pages";
import { MDXRemote } from "next-mdx-remote/rsc";
import "../../../styles/static-page.css";

export const metadata = {
  title: "Our First Coaching Session",
  description:
    "How to prepare for your first hour with Andy Sparks, what stays confidential, and what happens between sessions.",
  ...sharing("/coaching/kick-off", "coaching"),
};

export default function CoachingKickOffPage() {
  const page = getPageContent("coaching-kick-off");
  if (!page) return null;

  return (
    <section className="static-page">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://andysparks.co" },
          { name: "Executive Coaching", url: "https://andysparks.co/coaching" },
          { name: "Our First Coaching Session", url: "https://andysparks.co/coaching/kick-off" },
        ]}
      />
      <Container wide>
        <h1>{page.title}</h1>
        <div className="static-page-content about-body">
          <MDXRemote source={page.content} />
        </div>
      </Container>
    </section>
  );
}
