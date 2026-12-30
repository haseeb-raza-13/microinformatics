export const siteConfig = {
  name: "Microinformatics",
  description:
    "Advancing Data Science, AI & Bioinformatics through education, research, and innovation.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "https://microinformatics.org",
  domain: "microinformatics.org",
  email: "info@microinformatics.org",
  phone: "+92 339 1613132",
  phoneHref: "tel:+923391613132",
  legalName: "Microinformatics (Pvt.) Limited",
  studentsTrained: 500,
  chapters: ["Faisalabad", "Lahore", "Islamabad", "Karachi"],
  address: "Amin Town, West Canal Road, Faisalabad, Pakistan",
  socials: {
    linkedin: "https://linkedin.com/company/microinformatics",
    twitter: "https://twitter.com/microinformatics",
    github: "https://github.com/microinformatics",
    youtube: "https://youtube.com/@microinformatics",
  },
  incubators: [
    {
      name: "National Incubation Center Faisalabad",
      short: "NIC Faisalabad",
      url: "https://nicfaisalabad.com",
    },
    {
      name: "Beaconhouse International College",
      short: "BIC",
      url: "https://beaconhouse.edu.pk",
    },
  ],
};
