import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, ArrowRight, Phone } from "lucide-react";
import { footerNav } from "@/constants/navigation";
import { siteConfig } from "@/constants/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#f8fafc] border-t border-[#e2e8f0]">
      {/* CTA Strip */}
      <div className="border-b border-[#e2e8f0]">
        <div className="container-wide py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-[#0f172a] mb-1">
              Ready to start learning?
            </h3>
            <p className="text-[#64748b]">
              Join thousands of students advancing in Data Science & Bioinformatics.
            </p>
          </div>
          <Link
            href="/courses"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#D44500] to-[#F5B800] text-white font-semibold hover:opacity-90 transition-opacity shrink-0"
          >
            Browse Courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-wide py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center mb-4">
              <Image
                src="/micro-final.png"
                alt="Microinformatics"
                width={200}
                height={54}
                className="h-11 w-auto rounded-xl px-3 py-1"
              />
            </Link>
            <p className="text-[#64748b] text-sm leading-relaxed mb-6 max-w-xs">
              Advancing data science, AI & bioinformatics through education,
              research, and innovative solutions.
            </p>

            {/* Incubation Badges */}
            <div className="space-y-2 mb-6">
              <p className="text-xs text-[#94a3b8] font-medium uppercase tracking-wider">
                Incubated At
              </p>
              {siteConfig.incubators.map((inc) => (
                <div
                  key={inc.short}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#e2e8f0] mr-2"
                >
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#D44500] to-[#F5B800]" />
                  <span className="text-xs text-[#64748b] font-medium">{inc.short}</span>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {[
                { label: "LinkedIn", href: siteConfig.socials.linkedin, abbr: "in" },
                { label: "Twitter", href: siteConfig.socials.twitter, abbr: "X" },
                { label: "GitHub", href: siteConfig.socials.github, abbr: "gh" },
                { label: "YouTube", href: siteConfig.socials.youtube, abbr: "▶" },
              ].map(({ label, href, abbr }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white border border-[#e2e8f0] flex items-center justify-center text-[#64748b] hover:text-[#0f172a] hover:border-[#cbd5e1] transition-all text-xs font-bold"
                >
                  {abbr}
                </a>
              ))}
            </div>
          </div>

          {/* Education Links */}
          <div>
            <h4 className="text-[#0f172a] font-semibold mb-4 text-sm">Education</h4>
            <ul className="space-y-2.5">
              {footerNav.education.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#64748b] hover:text-[#F07000] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-[#0f172a] font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-2.5">
              {footerNav.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#64748b] hover:text-[#F07000] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services + Contact */}
          <div>
            <h4 className="text-[#0f172a] font-semibold mb-4 text-sm">Services</h4>
            <ul className="space-y-2.5 mb-6">
              {footerNav.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#64748b] hover:text-[#F07000] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-[#0f172a] font-semibold mb-3 text-sm">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-[#64748b]">
                <Mail className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#D44500]" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-[#0f172a] transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#64748b]">
                <Phone className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#D44500]" />
                <a href={siteConfig.phoneHref} className="hover:text-[#0f172a] transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#64748b]">
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#D44500]" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#e2e8f0]">
        <div className="container-wide py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#94a3b8]">
            © {year} Microinformatics. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="text-xs text-[#94a3b8] hover:text-[#64748b] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-[#94a3b8] hover:text-[#64748b] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
