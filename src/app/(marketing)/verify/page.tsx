import type { Metadata } from "next";
import { headers } from "next/headers";
import { CheckCircle2, CircleAlert, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/shared/page-hero";
import { siteConfig } from "@/constants/site";
import { certificateDate } from "@/lib/certificate-pdf";
import { normaliseCertificateNumber } from "@/lib/certificates";
import { prisma } from "@/lib/prisma";
import { publicQuery } from "@/lib/public-query";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const metadata: Metadata = {
  title: "Check a certificate",
  description: "Confirm that a Microinformatics certificate is genuine.",
};

interface PageProps { searchParams: Promise<{ id?: string | string[] }> }

async function look(number: string) {
  const list = await headers();
  if (!rateLimit(`verify:${clientIp((name) => list.get(name))}`, 60, 15 * 60 * 1000)) return "busy" as const;
  const found = await publicQuery(async () => ({
    cert: await prisma.certificate.findUnique({
      where: { number },
      select: { number: true, recipientName: true, courseTitle: true, issuedAt: true, revokedAt: true },
    }),
  }));
  return found ? found.cert : ("busy" as const);
}

export default async function VerifyPage({ searchParams }: PageProps) {
  const { id } = await searchParams;
  const number = typeof id === "string" ? normaliseCertificateNumber(id) : "";
  const result = number ? await look(number) : undefined;

  return (
    <>
      <PageHero title="Check a certificate" description="Enter the number printed on the certificate, or scan its QR code." />
      <section className="bg-white">
        <div className="container-narrow py-16">
          <form action="/verify" className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label htmlFor="id" className="mb-2 block font-bold">Certificate number</label>
              <input id="id" name="id" defaultValue={number} required maxLength={40} placeholder="MI-2027-AB23CD" autoComplete="off"
                className="h-12 w-full rounded-full border border-control bg-white px-5 text-lg uppercase placeholder:text-muted" />
            </div>
            <Button size="lg" type="submit">Check</Button>
          </form>

          <div role="status" className="mt-10">
            {result === "busy" && (
              <p className="text-lg text-body">We could not check this right now. Please try again in a few minutes.</p>
            )}
            {result === null && (
              <div className="flex gap-4 rounded-3xl bg-sand p-7">
                <SearchX className="mt-1 h-7 w-7 shrink-0 text-primary" />
                <div>
                  <h2 className="text-2xl">No certificate has this number</h2>
                  <p className="mt-2 text-lg text-body">Check the number and try again. If it still does not work, email <a className="text-primary underline underline-offset-4" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>
                </div>
              </div>
            )}
            {result && result !== "busy" && (
              <div className="rounded-3xl border-2 border-ink p-7 sm:p-9">
                <p className={`flex items-center gap-3 text-xl font-bold ${result.revokedAt ? "text-[#B42318]" : "text-[#0B7A4B]"}`}>
                  {result.revokedAt ? <CircleAlert className="h-7 w-7" /> : <CheckCircle2 className="h-7 w-7" />}
                  {result.revokedAt ? "This certificate has been withdrawn" : "This certificate is genuine"}
                </p>
                <h2 className="mt-6 text-3xl break-words">{result.recipientName}</h2>
                <dl className="mt-5 grid gap-5 sm:grid-cols-2 text-lg">
                  <div><dt className="text-muted">Course completed</dt><dd className="font-bold">{result.courseTitle}</dd></div>
                  <div><dt className="text-muted">Issued on</dt><dd className="font-bold">{certificateDate(result.issuedAt)}</dd></div>
                  <div><dt className="text-muted">Certificate number</dt><dd className="font-bold">{result.number}</dd></div>
                  <div><dt className="text-muted">Issued by</dt><dd className="font-bold">{siteConfig.legalName}</dd></div>
                </dl>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
