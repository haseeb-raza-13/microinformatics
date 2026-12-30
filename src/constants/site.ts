export const siteConfig = {
  name: "Microinformatics",
  description:
    "Courses, internships and events in biotechnology, bioinformatics and AI, from Pakistan to the world.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "https://microinformatics.org",
  domain: "microinformatics.org",
  email: "hr@microinformatics.org",
  phone: "+92 339 1613132",
  phoneHref: "tel:+923391613132",
  legalName: "Microinformatics (Pvt.) Limited",
  studentsTrained: 500,
  chapters: ["Faisalabad", "Lahore", "Islamabad", "Karachi"],
  address: "Amin Town, West Canal Road, Faisalabad, Pakistan",
  // Add only accounts the company has confirmed; the footer shows what is here.
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/microinformatics/" },
    { label: "Instagram", href: "https://www.instagram.com/microinformatics_updates/" },
  ] as { label: string; href: string }[],
  /** Set to true to bring back the team page and its links. */
  showTeam: false as boolean,
  leadership: [
    { name: "Haseeb Raza", role: "Chief Executive Officer" },
    { name: "Muhammad Subhan", role: "Director Human Resource" },
    { name: "Dr. Saeed Anwar", role: "Director" },
    { name: "Muhammad Rizwan Haider", role: "Director" },
  ],
  /** Printed on certificates. */
  certificateSigner: { name: "Haseeb Raza", role: "Chief Executive Officer" },
  incubators: [
    {
      name: "National Incubation Center Faisalabad",
      short: "NIC Faisalabad",
      url: "https://www.nicfaisalabad.com/",
    },
    {
      name: "Beaconhouse International College Faisalabad",
      short: "BIC",
      url: "https://bic.edu.pk/",
    },
  ],
};
