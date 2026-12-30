export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/coaching", label: "Coaching" },
  { href: "/teaching", label: "Teaching" },
  { href: "/essays", label: "Essays" },
];

export function currentSection(path: string, href: string) {
  if (path === href) return "page";
  if (path.startsWith(href + "/")) return "location";
  return undefined;
}
