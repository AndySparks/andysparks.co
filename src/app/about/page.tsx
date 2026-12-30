import { Magazine } from "./Magazine";
import { sharing } from "@/lib/sharing";
import { profile } from "@/lib/profile";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";

export const metadata = {
  title: { absolute: "About Andy Sparks" },
  description: profile.description,
  ...sharing("/about", "about"),
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://andysparks.co" },
        { name: "About", url: "https://andysparks.co/about" },
      ]} />
      <Magazine />
    </>
  );
}
