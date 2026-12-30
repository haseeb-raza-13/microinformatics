export const mainNav = [
  {
    label: "Education",
    href: "/courses",
    children: [
      { label: "All Courses", href: "/courses" },
      { label: "Data Science", href: "/courses?category=DATA_SCIENCE" },
      { label: "Artificial Intelligence", href: "/courses?category=AI" },
      { label: "Bioinformatics", href: "/courses?category=BIOINFORMATICS" },
      { label: "Research", href: "/courses?category=RESEARCH" },
    ],
  },
  {
    label: "Startup",
    href: "/startup",
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "AI Automation", href: "/services/ai-automation" },
      { label: "Web Development", href: "/services/web-development" },
      { label: "App Development", href: "/services/app-development" },
    ],
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/team" },
      { label: "Partners", href: "/partners" },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const footerNav = {
  education: [
    { label: "All Courses", href: "/courses" },
    { label: "Data Science", href: "/courses?category=DATA_SCIENCE" },
    { label: "Artificial Intelligence", href: "/courses?category=AI" },
    { label: "Bioinformatics", href: "/courses?category=BIOINFORMATICS" },
    { label: "Research", href: "/courses?category=RESEARCH" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/team" },
    { label: "Startup", href: "/startup" },
    { label: "Partners", href: "/partners" },
    { label: "Blog", href: "/blog" },
  ],
  services: [
    { label: "AI Automation", href: "/services/ai-automation" },
    { label: "Web Development", href: "/services/web-development" },
    { label: "App Development", href: "/services/app-development" },
    { label: "Consulting", href: "/services/consulting" },
    { label: "Contact Us", href: "/contact" },
  ],
};
