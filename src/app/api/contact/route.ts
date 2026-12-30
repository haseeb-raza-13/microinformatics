import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { invalid, readJson, tooManyRequests, writeError } from "@/lib/api";
import { sendAdminInquiryNotification, sendInquiryConfirmation } from "@/lib/mail";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validations";

export async function POST(req: NextRequest) {
  const ip = clientIp((name) => req.headers.get(name));
  // A visitor can fake the address header, so there is also a limit for everyone together.
  if (!rateLimit(`contact:${ip}`, 10, 60 * 60 * 1000) || !rateLimit("contact:all", 100, 60 * 60 * 1000)) return tooManyRequests();

  const parsed = contactSchema.safeParse(await readJson(req));
  if (!parsed.success) return invalid(parsed.error);
  const data = parsed.data;

  try {
    const inquiry = await prisma.inquiry.create({ data: { ...data, ipAddress: ip } });

    // The inquiry is saved, so an email failure must not fail the request.
    void Promise.allSettled([
      sendAdminInquiryNotification(data),
      sendInquiryConfirmation({ name: data.name, email: data.email, subject: data.subject }),
    ]).then((results) => {
      for (const r of results) if (r.status === "rejected") console.error(r.reason);
    });

    return NextResponse.json({ success: true, id: inquiry.id }, { status: 201 });
  } catch (error) {
    return writeError(error);
  }
}
