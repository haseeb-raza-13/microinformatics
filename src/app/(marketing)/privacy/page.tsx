import type { Metadata } from "next";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = { title: "Privacy notice", description: "How Microinformatics uses personal information." };

export default function PrivacyPage() {
  return (
    <section className="bg-white">
      <div className="container-narrow py-16 prose-content text-lg">
        <h1 className="text-4xl md:text-5xl">Privacy notice</h1>
        <p>Last updated: 30 December 2026</p>
        <h2>What we collect</h2>
        <p>When you contact us, we keep your name, email, phone number if you give it, your message, and your internet (IP) address.</p>
        <p>When you create an account, we keep your name, email, an encrypted form of your password, and your course activity.</p>
        <h2>Why we use it</h2>
        <p>We use it to answer you, run courses and programmes, keep accounts secure and prevent misuse. We do not sell it.</p>
        <h2>Who can see it</h2>
        <p>Our authorised staff can see it, along with the companies that host our website and deliver our email, which process it for us.</p>
        <h2>Cookies</h2>
        <p>We use the cookies needed to keep you signed in and protect forms.</p>
        <h2>Your choices</h2>
        <p>You can ask to see, correct or delete your information by writing to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>
      </div>
    </section>
  );
}
