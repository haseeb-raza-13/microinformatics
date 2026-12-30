import type { Metadata } from "next";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = { title: "Terms of use", description: "Terms for using the Microinformatics website." };

export default function TermsPage() {
  return (
    <section className="bg-white">
      <div className="container-narrow py-16 prose-content text-lg">
        <h1 className="text-4xl md:text-5xl">Terms of use</h1>
        <p>Last updated: 30 December 2026</p>
        <h2>About this site</h2>
        <p>This website is run by {siteConfig.legalName}, {siteConfig.address}.</p>
        <h2>Your account</h2>
        <p>Give correct details, keep your password private and do not share your account.</p>
        <h2>Course material</h2>
        <p>Course material is for your own learning. Do not copy, resell or publish it without written permission.</p>
        <h2>Fees and places</h2>
        <p>Fees, dates and refund terms are given to you before you pay for a programme. Registering interest does not guarantee a place.</p>
        <h2>Research information</h2>
        <p>Information about SepDX describes research. It is not medical advice.</p>
        <h2>Questions</h2>
        <p>Write to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>
      </div>
    </section>
  );
}
