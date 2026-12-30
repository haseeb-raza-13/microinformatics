import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerNav } from "@/constants/navigation";
import { siteConfig } from "@/constants/site";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-wide py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.5fr]">
        <div>
          <Link href="/" className="inline-block rounded-3xl bg-white px-5 py-3">
            <Image src="/micro-final.png" alt="Microinformatics home" width={461} height={158} className="h-14 w-auto" />
          </Link>
          <p className="mt-5 max-w-xs text-white/75">{siteConfig.description}</p>
        </div>

        {footerNav.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-lg">{group.title}</h2>
            <ul className="mt-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1.5 text-white/75 hover:text-white hover:underline underline-offset-4">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="text-lg">Head office</h2>
          <ul className="mt-3 space-y-3 text-white/75">
            <li className="flex gap-3"><MapPin className="w-5 h-5 mt-0.5 shrink-0 text-gold" />{siteConfig.address}</li>
            <li className="flex gap-3"><Phone className="w-5 h-5 mt-0.5 shrink-0 text-gold" /><a href={siteConfig.phoneHref} className="hover:text-white">{siteConfig.phone}</a></li>
            <li className="flex gap-3"><Mail className="w-5 h-5 mt-0.5 shrink-0 text-gold" /><a href={`mailto:${siteConfig.email}`} className="hover:text-white break-all">{siteConfig.email}</a></li>
          </ul>
          {siteConfig.socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-4">
              {siteConfig.socials.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s.label}</a></li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-wide py-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-sm text-white/70">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="py-1 hover:text-white">Privacy</Link>
            <Link href="/terms" className="py-1 hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
