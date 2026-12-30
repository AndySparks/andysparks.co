import type { Metadata } from "next";

const artwork = {
  home: "Andy Sparks, writer, teacher and executive coach. Andy in aviator sunglasses and a flight suit with a Goose patch.",
  teaching: "Startup Lab: Validate at The Ohio State University. University Hall framed by trees.",
  about: "Andy Sparks raising a glass at Shotwell’s Saloon.",
  coaching: "Executive coaching with Andy Sparks.",
  essays: "Essays by Andy Sparks. A sparrowhawk takes flight.",
  newsletter: "Essays by Andy, a newsletter. A writer in a redwood study.",
};

export function sharing(path: string, card: keyof typeof artwork = "home"): Metadata {
  const image = {
    url: card === "home" ? "/share/home-goose.jpg" : `/share/${card}.jpg`,
    width: 1200,
    height: 630,
    alt: artwork[card],
  };
  return {
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Andy Sparks",
      url: path,
      images: [image],
    },
    twitter: { card: "summary_large_image", site: "@andysparks", images: [image] },
  };
}
