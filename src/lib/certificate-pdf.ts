import path from "node:path";
import PDFDocument from "pdfkit";
import QRCode from "qrcode";
import { siteConfig } from "@/constants/site";

const file = (...parts: string[]) => path.join(process.cwd(), "public", ...parts);
const REGULAR = file("fonts", "Nunito_400Regular.ttf");
const BOLD = file("fonts", "Nunito_700Bold.ttf");
const DISPLAY = file("fonts", "Quicksand_700Bold.ttf");
// Joined letters such as "fi" are lost when text is copied from the PDF, so keep them apart.
const PLAIN = { features: { liga: false } } as unknown as PDFKit.Mixins.TextOptions;
const INK = "#14110F", BODY = "#3D352F", PRIMARY = "#D44500", EMBER = "#E06000", GOLD = "#E8C010";

export const verifyUrl = (number: string) => `${siteConfig.url}/verify?id=${encodeURIComponent(number)}`;

export const certificateDate = (date: Date) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Karachi" }).format(date);

export interface CertificateDetails {
  number: string;
  recipientName: string;
  courseTitle: string;
  issuedAt: Date;
}

export async function renderCertificate(cert: CertificateDetails): Promise<Buffer> {
  const qr = await QRCode.toBuffer(verifyUrl(cert.number), { width: 480, margin: 1, color: { dark: INK, light: "#FFFFFF" } });

  const doc = new PDFDocument({
    size: "A4",
    layout: "landscape",
    margin: 0,
    font: REGULAR,
    lang: "en",
    displayTitle: true,
    info: { Title: `Certificate ${cert.number}`, Author: siteConfig.legalName, Subject: cert.courseTitle },
  });
  const chunks: Buffer[] = [];
  const done = new Promise<Buffer>((resolve, reject) => {
    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
  });

  const { width, height } = doc.page;
  doc.rect(0, 0, width, height).fill("#FFFFFF");

  // The logo's helix runs down the left edge.
  const band = 150, mid = band / 2, reach = 44, turn = height / 1.5;
  doc.rect(0, 0, band, height).fill(INK);
  const strand = (y: number, side: 1 | -1) => mid + side * reach * Math.sin((y / turn) * Math.PI * 2);
  doc.lineCap("round");
  for (let y = 12, i = 0; y < height; y += 22, i++) {
    doc.moveTo(strand(y, 1), y).lineTo(strand(y, -1), y).lineWidth(4).stroke(i % 2 ? GOLD : EMBER);
  }
  for (const [side, colour] of [[-1, GOLD], [1, EMBER]] as const) {
    doc.moveTo(strand(-10, side), -10);
    for (let y = -6; y <= height + 10; y += 4) doc.lineTo(strand(y, side), y);
    doc.lineWidth(10).lineJoin("round").stroke(colour);
  }

  const left = 205, right = width - 60, room = right - left;
  /** One line, made smaller only when it would not fit. */
  const line = (text: string, y: number, font: string, size: number, colour: string) => {
    doc.font(font);
    let fitted = size;
    while (fitted > 14 && doc.fontSize(fitted).widthOfString(text, PLAIN) > room) fitted -= 1;
    doc.fontSize(fitted).fillColor(colour).text(text, left, y + (size - fitted) * 0.6, { ...PLAIN, width: room, height: fitted * 1.4, lineBreak: fitted <= 14, ellipsis: true });
  };

  doc.image(file("micro-final.png"), left - 4, 48, { height: 62 });
  line("Certificate of Completion", 142, DISPLAY, 36, INK);
  line("This is to certify that", 212, REGULAR, 16, BODY);
  line(cert.recipientName, 238, DISPLAY, 42, PRIMARY);
  line("has completed all lessons of the course", 308, REGULAR, 16, BODY);
  line(cert.courseTitle, 334, BOLD, 27, INK);
  line(`Issued on ${certificateDate(cert.issuedAt)}`, 384, REGULAR, 16, BODY);

  const base = 452;
  doc.font(BOLD).fontSize(15).fillColor(INK).text(siteConfig.certificateSigner.name, left, base + 32, PLAIN);
  doc.font(REGULAR).fontSize(13).fillColor(BODY)
    .text(siteConfig.certificateSigner.role, left, base + 53, PLAIN)
    .text(`Issued by ${siteConfig.legalName}`, left, base + 71, PLAIN);

  const qrSize = 92;
  doc.image(qr, right - qrSize, base, { width: qrSize });
  doc.font(REGULAR).fontSize(12).fillColor(BODY).text("Check this certificate", right - qrSize - 190, base + 34, { ...PLAIN, width: 178, align: "right" });
  doc.font(BOLD).fontSize(13).fillColor(INK).text(cert.number, right - qrSize - 190, base + 51, { ...PLAIN, width: 178, align: "right" });
  doc.font(REGULAR).fontSize(12).fillColor(BODY).text(`${new URL(siteConfig.url).host}/verify`, right - qrSize - 190, base + 71, { ...PLAIN, width: 178, align: "right" });

  doc.end();
  return done;
}
