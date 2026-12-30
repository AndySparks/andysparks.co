import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";

export default function NewsletterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://andysparks.co" },
          { name: "Essays by Andy", url: "https://andysparks.co/newsletter" },
        ]}
      />
      {children}
    </>
  );
}
