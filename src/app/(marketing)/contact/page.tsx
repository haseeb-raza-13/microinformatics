import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/shared/contact-form";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ask about courses, internships, events and partnerships with Microinformatics.",
};

interface PageProps { searchParams: Promise<{ topic?: string | string[] }> }

export default async function ContactPage({ searchParams }: PageProps) {
  const { topic } = await searchParams;
  const subject = typeof topic === "string" ? topic.slice(0, 180) : "";
  const details = [
    { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: Phone, label: "Phone and WhatsApp", value: siteConfig.phone, href: siteConfig.phoneHref },
    { icon: MapPin, label: "Head office", value: siteConfig.address },
  ];

  return (
    <section className="grid lg:grid-cols-[1fr_1.3fr] lg:min-h-[calc(100vh-4.5rem)]">
      <div className="bg-primary text-white px-[clamp(1.25rem,5vw,5rem)] py-16">
        <h1 className="text-4xl md:text-5xl">Talk to us</h1>
        <p className="mt-4 text-lg max-w-md">Ask about a course, an internship, an event or working together.</p>
        <ul className="mt-10 space-y-6">
          {details.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="flex gap-4">
              <Icon className="w-6 h-6 mt-1 shrink-0" />
              <div>
                <h2 className="text-lg">{label}</h2>
                {href ? <a href={href} className="text-lg underline underline-offset-4 break-all">{value}</a> : <p className="text-lg">{value}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white px-[clamp(1.25rem,5vw,5rem)] py-16">
        <div className="max-w-xl"><ContactForm key={subject} subject={subject} /></div>
      </div>
    </section>
  );
}
