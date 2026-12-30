import { profile } from "@/lib/profile";
export function GET() {
  const content = `# Andy Sparks

> ${profile.description}

## About

Andy teaches entrepreneurship at The Ohio State University, coaches startup founders and CEOs, and is writing his first novel. He wrote The Holloway Guide to Raising Venture Capital.

Previously, Andy co-founded Mattermark (B2B analytics, grew to $5M ARR and over 100,000 newsletter subscribers) and Holloway (digital book publishing). He raised over $20M in venture capital across three companies and is a Harvard Business School case study subject. He is also building Management Craft, a library of mental models and frameworks for management.

## Coaching

Since 2020, Andy has spent 2,000+ hours coaching 50+ founders. Most of his clients run venture-backed B2B software companies with ten to a few hundred employees. Clients set the agenda. Sessions usually last an hour every other week by phone or Zoom.

## Links

- Homepage: https://andysparks.co
- Coaching: https://andysparks.co/coaching
- Coaching logistics (fees, availability, cancellations): https://andysparks.co/coaching/logistics
- About: https://andysparks.co/about
- Teaching: https://andysparks.co/teaching
- Essays: https://andysparks.co/essays
- Contact: https://andysparks.co/contact
- Media: https://andysparks.co/media
- Management Craft: https://managementcraft.co
- LinkedIn: https://www.linkedin.com/in/andyjsparks/
- X/Twitter: https://x.com/andysparks
- Full content: https://andysparks.co/llms-full.txt
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
