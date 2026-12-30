/**
 * End-to-end check against the built site and a local MySQL database.
 * Run "npm run build" first, then "npm run test:smoke".
 * Uses its own accounts (@smoke.test), removes them afterwards, and sends no email.
 */
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local", quiet: true });
import { spawn } from "node:child_process";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client";
import { siteConfig } from "../src/constants/site";
import { createAdapter, parseDatabaseUrl } from "../src/lib/db-adapter";

const { host } = parseDatabaseUrl(process.env.DATABASE_URL);
if (!["127.0.0.1", "localhost"].includes(host)) throw new Error("Refusing to run against a remote database.");

const PORT = 3123;
const BASE = `http://localhost:${PORT}`;
const PASSWORD = "Smoke-test-password-1";
const db = new PrismaClient({ adapter: createAdapter(process.env.DATABASE_URL) });

let failed = 0;
function check(name: string, ok: boolean, detail: unknown = "") {
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok ? "" : `  -> ${JSON.stringify(detail)}`}`);
}

class Visitor {
  private cookies = new Map<string, string>();
  async request(method: string, path: string, body?: unknown) {
    const res = await fetch(BASE + path, {
      method,
      redirect: "manual",
      headers: {
        cookie: [...this.cookies].map(([k, v]) => `${k}=${v}`).join("; "),
        ...(body !== undefined && { "content-type": "application/json" }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    for (const cookie of res.headers.getSetCookie()) {
      const [pair] = cookie.split(";");
      const at = pair.indexOf("=");
      this.cookies.set(pair.slice(0, at), pair.slice(at + 1));
    }
    const text = await res.text();
    let json;
    try { json = JSON.parse(text); } catch { json = null; }
    return { status: res.status, text, json, location: res.headers.get("location") };
  }
  async login(email: string, password: string) {
    const { json } = await this.request("GET", "/api/auth/csrf");
    await this.request("POST", "/api/auth/callback/credentials", { csrfToken: json.csrfToken, email, password, json: "true" });
    return (await this.request("GET", "/api/auth/session")).json?.user ?? null;
  }
}

async function cleanUp() {
  const mine = { email: { endsWith: "@smoke.test" } };
  await db.lessonProgress.deleteMany({ where: { user: mine } });
  await db.certificate.deleteMany({ where: { user: mine } });
  await db.enrollment.deleteMany({ where: { user: mine } });
  await db.inquiry.deleteMany({ where: mine });
  await db.course.deleteMany({ where: { slug: { startsWith: "smoke-test-" } } });
  await db.user.deleteMany({ where: mine });
}

async function run() {
  const guest = new Visitor();
  const student = new Visitor();
  const admin = new Visitor();
  const free = await db.course.findFirstOrThrow({ where: { status: "PUBLISHED", price: 0 }, include: { sections: { include: { lessons: true } } } });
  const paid = await db.course.findFirstOrThrow({ where: { status: "PUBLISHED", price: { gt: 0 } }, include: { sections: { include: { lessons: true } } } });
  const draft = await db.blogPost.findFirst({ where: { status: "DRAFT" } });

  const link = (await db.course.findUniqueOrThrow({ where: { id: free.id }, select: { materialsUrl: true } })).materialsUrl;
  const paidLink = (await db.course.findUniqueOrThrow({ where: { id: paid.id }, select: { materialsUrl: true } })).materialsUrl;
  check("free course has a materials link", !!link);
  const videos = await db.lesson.findMany({ where: { videoUrl: { not: null } }, select: { videoUrl: true } });
  const showsVideo = (text: string) => videos.some((v) => text.includes(v.videoUrl!));
  const shows = (text: string, url: string | null) => !!url && text.includes(url);

  // Hosting
  check("health check", (await guest.request("GET", "/api/health")).json?.ok === true);
  check("unknown page gives 404", (await guest.request("GET", "/no-such-page")).status === 404);
  check("sitemap lists courses", (await guest.request("GET", "/sitemap.xml")).text.includes(`/courses/${free.slug}`));
  for (const path of ["/", "/courses", `/courses/${free.slug}`, `/courses/${paid.slug}`, "/api/courses", `/api/courses/${free.id}`, `/api/courses/${paid.id}`]) {
    const { text } = await guest.request("GET", path);
    check(`materials link not exposed on ${path.replace(free.id, "[free]").replace(paid.id, "[paid]")}`, !shows(text, link) && !shows(text, paidLink) && !text.includes("materialsUrl") && !showsVideo(text));
  }

  // Public pages
  for (const path of ["/", "/courses", `/courses/${free.slug}`, "/about", "/services", "/blog", "/services/ai-automation"]) {
    const res = await guest.request("GET", path);
    check(`page ${path}`, res.status === 200, res.status);
  }
  check("course list shows a course", (await guest.request("GET", "/courses")).text.includes(free.title.replace("&", "&amp;")));
  check("search finds a course", (await guest.request("GET", "/api/courses?search=PYTHON")).json?.courses?.length > 0);
  check("tag search works", (await guest.request("GET", "/api/courses?search=docker")).json?.courses?.length > 0);
  check("category filter works", (await guest.request("GET", "/api/courses?category=AI")).json?.courses?.every((c: { category: string }) => c.category === "AI"));
  if (draft) {
    check("draft post is hidden", (await guest.request("GET", `/api/blog/${draft.id}`)).status === 404);
    check("draft filter is ignored", (await guest.request("GET", "/api/blog?status=DRAFT")).json?.posts?.length === 0);
  }

  // The team page is switched on and off in src/constants/site.ts
  check("team page matches its setting", (await guest.request("GET", "/team")).status === (siteConfig.showTeam ? 200 : 404));
  if (!siteConfig.showTeam) {
    check("team names are not public", (await guest.request("GET", "/api/team")).json?.length === 0);
    for (const path of ["/", "/about", "/contact", "/sitemap.xml"]) {
      check(`no team link on ${path}`, !/\/team["<]/.test((await guest.request("GET", path)).text));
    }
  }

  // Contact form
  const message = { name: "Smoke Test", email: "visitor@smoke.test", subject: "Internship application", message: "This is an automated test message." };
  check("contact form saves", (await guest.request("POST", "/api/contact", message)).status === 201);
  check("message is in the database", (await db.inquiry.count({ where: { email: message.email } })) === 1);

  // Registration and login
  const account = { name: "Smoke Student", email: "Student@Smoke.test", password: PASSWORD, role: "ADMIN" };
  const registered = await guest.request("POST", "/api/auth/register", account);
  check("student registers", registered.status === 201, registered.json);
  check("cannot register as admin", registered.json?.role === "STUDENT", registered.json);
  check("duplicate email refused", (await guest.request("POST", "/api/auth/register", account)).status === 409);
  check("wrong password refused", (await new Visitor().login("student@smoke.test", "wrong-password")) === null);
  check("student signs in", (await student.login("student@smoke.test", PASSWORD))?.role === "STUDENT");
  check("dashboard opens", (await student.request("GET", "/dashboard")).status === 200);
  const adminPage = await student.request("GET", "/admin");
  check("student kept out of admin", adminPage.status === 307 || adminPage.status === 403, adminPage.status);
  check("student cannot create courses", (await student.request("POST", "/api/courses", {})).status === 403);

  const guard = (await guest.request("GET", "/admin/courses")).location ?? "";
  check("sign-in returns to the requested page", new URL(guard, BASE).searchParams.get("callbackUrl") === "/admin/courses", guard);
  await student.request("PUT", "/api/user/profile", { name: "Smoke Renamed" });
  check("new name shows at once", (await student.request("GET", "/api/auth/session")).json?.user?.name === "Smoke Renamed");
  await student.request("PUT", "/api/user/profile", { name: "Smoke Student" });

  // Enrolment and access
  check("lessons closed before enrolling", (await student.request("GET", `/courses/${free.slug}/learn`)).status === 307);
  const twice = await Promise.all([1, 2, 3].map(() => student.request("POST", `/api/courses/${free.id}/enroll`)));
  check("free enrolment works, even when sent more than once", twice.map((r) => r.status).sort().join() === "200,409,409", twice.map((r) => r.status));
  check("lessons open after enrolling", (await student.request("GET", `/courses/${free.slug}/learn`)).status === 200);
  check("materials link shown on the course page", shows((await student.request("GET", `/courses/${free.slug}`)).text, link));
  check("materials link shown in the lessons", shows((await student.request("GET", `/courses/${free.slug}/learn`)).text, link));
  check("lesson video shown to the student", showsVideo((await student.request("GET", `/courses/${free.slug}/learn`)).text));
  check("paid materials stay hidden", !shows((await student.request("GET", `/courses/${paid.slug}`)).text, paidLink));
  check("paid course cannot be taken free", (await student.request("POST", `/api/courses/${paid.id}/enroll`)).status === 402);
  const lessons = free.sections.flatMap((s) => s.lessons);
  check("other course's lesson refused", (await student.request("PUT", `/api/courses/${free.id}/progress`, { lessonId: paid.sections[0].lessons[0].id })).status === 404);
  let last;
  const myCertificates = () => db.certificate.findMany({ where: { user: { email: "student@smoke.test" } } });
  await student.request("PUT", `/api/courses/${free.id}/progress`, { lessonId: lessons[0].id });
  await student.request("GET", "/dashboard/certificates");
  check("no certificate before the course is finished", (await myCertificates()).length === 0);
  for (const lesson of lessons) last = await student.request("PUT", `/api/courses/${free.id}/progress`, { lessonId: lesson.id });
  check("finishing all lessons completes the course", last?.json?.finished === true && last.json.progress === 100, last?.json);
  const [cert, ...extra] = await myCertificates();
  check("one certificate is issued automatically", !!cert && extra.length === 0 && /^MI-\d{4}-[2-9A-Z]{6}$/.test(cert.number) && cert.recipientName === "Smoke Student", cert);
  await student.request("PUT", `/api/courses/${free.id}/progress`, { lessonId: lessons[0].id });
  check("finishing again gives no second certificate", (await myCertificates()).length === 1);
  check("certificate is listed for the student", (await student.request("GET", "/dashboard/certificates")).text.includes(cert.number));
  const pdf = await student.request("GET", `/api/certificates/${cert.number}`);
  check("certificate PDF downloads", pdf.status === 200 && pdf.text.startsWith("%PDF-"), pdf.status);
  check("visitors cannot download the PDF", (await guest.request("GET", `/api/certificates/${cert.number}`)).status === 401);
  const verified = await guest.request("GET", `/verify?id=${cert.number.toLowerCase()}`);
  check("public page confirms the certificate", verified.text.includes("This certificate is genuine") && verified.text.includes("Smoke Student"));
  check("public page hides the email", !verified.text.toLowerCase().includes("student@smoke.test"));
  check("unknown number is not confirmed", (await guest.request("GET", "/verify?id=MI-2026-000000")).text.includes("No certificate has this number"));
  check("student cannot change certificates", (await student.request("PATCH", `/api/admin/certificates/${cert.id}`, { revoked: false })).status === 403);
  await db.certificate.delete({ where: { id: cert.id } });
  await student.request("GET", "/dashboard/certificates");
  check("earlier finishers receive theirs", (await myCertificates()).length === 1);

  await db.enrollment.updateMany({ where: { courseId: free.id, user: { email: "student@smoke.test" } }, data: { status: "REFUNDED" } });
  check("refunded student loses access", (await student.request("GET", `/courses/${free.slug}/learn`)).status === 307);
  check("refunded student loses the materials link", !shows((await student.request("GET", `/courses/${free.slug}`)).text, link));

  // Admin
  await db.user.create({ data: { name: "Smoke Admin", email: "admin@smoke.test", role: "ADMIN", password: await bcrypt.hash(PASSWORD, 12) } });
  check("admin signs in", (await admin.login("admin@smoke.test", PASSWORD))?.role === "ADMIN");
  for (const path of ["/admin", "/admin/courses", `/admin/courses/${free.id}`, "/admin/blog", "/admin/services", "/admin/team", "/admin/inquiries", "/admin/certificates", "/admin/users", "/admin/enrollments"]) {
    const res = await admin.request("GET", path);
    check(`page ${path.replace(free.id, "[id]")}`, res.status === 200, res.status);
  }
  const [issued] = await db.certificate.findMany({ where: { user: { email: "student@smoke.test" } } });
  const patch = (body: object) => admin.request("PATCH", `/api/admin/certificates/${issued.id}`, body);
  check("other students cannot read it", (await (async () => { const other = new Visitor(); await guest.request("POST", "/api/auth/register", { name: "Other Student", email: "other@smoke.test", password: PASSWORD }); await other.login("other@smoke.test", PASSWORD); return other.request("GET", `/api/certificates/${issued.number}`); })()).status === 404);
  check("admin corrects the name", (await patch({ recipientName: "Corrected Name" })).json?.recipientName === "Corrected Name");
  check("admin withdraws it", (await patch({ revoked: true, reason: "Test" })).status === 200);
  const withdrawn = (await guest.request("GET", `/verify?id=${issued.number}`)).text;
  check("public page shows it as withdrawn", withdrawn.includes("has been withdrawn") && !withdrawn.includes("This certificate is genuine"));
  check("withdrawn PDF is refused", (await student.request("GET", `/api/certificates/${issued.number}`)).status === 410);
  const created = await admin.request("POST", "/api/courses", {
    title: "Smoke test course", slug: "smoke-test-course", description: "Created by the automated test.", category: "AI", level: "BEGINNER", price: 1500, tags: ["smoke"], featured: true,
  });
  check("admin creates a course", created.status === 201, created.json);
  const edited = await admin.request("PUT", `/api/courses/${created.json?.id}`, { title: "Smoke test course, edited" });
  check("editing the title keeps other fields", edited.json?.price === 1500 && edited.json?.featured === true, edited.json);
  await admin.request("PUT", `/api/courses/${created.json?.id}`, { materialsUrl: "https://drive.google.com/drive/folders/smoke" });
  check("admin sees the saved materials link", (await admin.request("GET", `/admin/courses/${created.json?.id}`)).text.includes("folders/smoke"));
  check("unsafe materials link refused", (await admin.request("PUT", `/api/courses/${created.json?.id}`, { materialsUrl: "javascript:alert(1)" })).status === 422);
  check("unpublished course is hidden", (await guest.request("GET", "/courses/smoke-test-course")).status === 404);
  check("admin deletes the course", (await admin.request("DELETE", `/api/courses/${created.json?.id}`)).status === 200);
  const revenue = async () => (await admin.request("GET", "/api/admin/stats")).json?.totalRevenue;
  const before = await revenue();
  await db.enrollment.updateMany({ where: { user: { email: "student@smoke.test" } }, data: { paidAmount: 500 } });
  check("refunds are not revenue", (await revenue()) === before);
  await db.user.update({ where: { email: "admin@smoke.test" }, data: { role: "STUDENT" } });
  check("removed admin loses access at once", (await admin.request("GET", "/api/inquiries")).status === 403);
  await db.user.delete({ where: { email: "admin@smoke.test" } });
  check("deleted user is signed out", (await admin.request("GET", "/dashboard")).status === 307);
}

async function main() {
  const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], {
    env: { ...process.env, NODE_ENV: "production", NEXTAUTH_URL: BASE, SMTP_HOST: "127.0.0.1", SMTP_PORT: "1", SMTP_USER: "test@smoke.test", SMTP_PASS: "" },
    stdio: ["ignore", "ignore", "pipe"],
  });
  let errors = "";
  server.stderr.on("data", (chunk) => (errors += chunk));
  try {
    let ready = false;
    for (let i = 0; i < 40 && !ready; i++) {
      ready = await fetch(`${BASE}/about`).then((r) => r.ok, () => false);
      if (!ready) await new Promise((r) => setTimeout(r, 500));
    }
    if (!ready) throw new Error(`The site did not start. Is it built?\n${errors}`);
    await cleanUp();
    await run();
  } finally {
    await cleanUp();
    server.kill();
    await db.$disconnect();
  }
  // Refused email is expected here, because the test points it at a closed port.
  const unexpected = errors.split("\n").filter((l) => /^\s*(⨯|Error|\w*Error:|TypeError|Prisma)/.test(l) && !/ECONNREFUSED/.test(l));
  if (unexpected.length) console.log("Server errors:\n" + [...new Set(unexpected)].slice(0, 10).join("\n"));
  console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
  process.exitCode = failed ? 1 : 0;
}

main().catch((error) => { console.error(error); process.exit(1); });
