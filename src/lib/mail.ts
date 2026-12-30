import nodemailer from "nodemailer";
import { escapeHtml } from "@/lib/utils";

const smtpPort = Number(process.env.SMTP_PORT) || 587;

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: smtpPort,
  secure: smtpPort === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendAdminInquiryNotification(data: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}) {
  await transporter.sendMail({
    from: `"Microinformatics" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `[New Inquiry] ${data.subject}`,
    html: `
      <h2>New Contact Inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      ${data.phone ? `<p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>` : ""}
      <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
      <hr />
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(data.message).replace(/\n/g, "<br/>")}</p>
    `,
  });
}

export async function sendInquiryConfirmation(data: {
  name: string;
  email: string;
  subject: string;
}) {
  await transporter.sendMail({
    from: `"Microinformatics" <${process.env.SMTP_USER}>`,
    to: data.email,
    subject: `We received your inquiry — ${data.subject}`,
    html: `
      <h2>Thank you, ${escapeHtml(data.name)}!</h2>
      <p>We have received your inquiry regarding "<strong>${escapeHtml(data.subject)}</strong>".</p>
      <p>Our team will get back to you within 24-48 hours.</p>
      <br/>
      <p>Best regards,<br/>The Microinformatics Team</p>
      <p><a href="https://microinformatics.org">microinformatics.org</a></p>
    `,
  });
}

export async function sendEnrollmentConfirmation(data: {
  name: string;
  email: string;
  courseName: string;
}) {
  await transporter.sendMail({
    from: `"Microinformatics" <${process.env.SMTP_USER}>`,
    to: data.email,
    subject: `Enrollment Confirmed — ${data.courseName}`,
    html: `
      <h2>You're enrolled!</h2>
      <p>Hi ${escapeHtml(data.name)},</p>
      <p>You have been successfully enrolled in <strong>${escapeHtml(data.courseName)}</strong>.</p>
      <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/courses">Go to your dashboard</a> to start learning.</p>
      <br/>
      <p>Best regards,<br/>The Microinformatics Team</p>
    `,
  });
}
