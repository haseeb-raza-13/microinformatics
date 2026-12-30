import { siteConfig } from "@/constants/site";

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

const teamLink = siteConfig.showTeam ? [{ label: "Our team", href: "/team" }] : [];

export const mainNav: NavItem[] = [
  { label: "Courses", href: "/courses" },
  { label: "Internships", href: "/internships" },
  { label: "Events", href: "/events" },
  { label: "Chapters", href: "/chapters" },
  {
    label: "Company",
    href: "/about",
    children: [
      { label: "About us", href: "/about" },
      ...teamLink,
      { label: "Partners", href: "/partners" },
      { label: "SepDX research", href: "/startup" },
      { label: "Services", href: "/services" },
      { label: "Blog", href: "/blog" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerNav = [
  {
    title: "Learn",
    links: [
      { label: "All courses", href: "/courses" },
      { label: "Internships", href: "/internships" },
      { label: "Events", href: "/events" },
      { label: "Chapters", href: "/chapters" },
      { label: "Check a certificate", href: "/verify" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      ...teamLink,
      { label: "Partners", href: "/partners" },
      { label: "SepDX research", href: "/startup" },
      { label: "Services", href: "/services" },
      { label: "Blog", href: "/blog" },
    ],
  },
];
