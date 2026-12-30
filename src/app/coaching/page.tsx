import { sharing } from "@/lib/sharing";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { getPageContent } from "@/lib/pages";
import "../../styles/static-page.css";
import { CoachingProfile } from "./CoachingProfile";

export const metadata = {
  title: "Executive Coaching for Startup Founders & CEOs",
  description:
    "Andy Sparks coaches startup founders and CEOs, usually for an hour every other week. 2,000+ hours coaching 50+ founders.",
  ...sharing("/coaching", "coaching"),
};

const coachingSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Andy Sparks Executive Coaching",
  description:
    "Andy Sparks coaches startup founders and CEOs, usually for an hour every other week.",
  url: "https://andysparks.co/coaching",
  provider: {
    "@type": "Person",
    name: "Andy Sparks",
    url: "https://andysparks.co",
  },
  areaServed: "Worldwide",
  serviceType: "Executive Coaching",
};

export default function CoachingPage() {
  const page = getPageContent("coaching");
  if (!page) return null;

  return (
    <section className="static-page">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://andysparks.co" },
          { name: "Executive Coaching", url: "https://andysparks.co/coaching" },
        ]}
      />
      <JsonLd data={coachingSchema} />
      <Container wide>
        <CoachingProfile page={page} />
      </Container>
    </section>
  );
}
