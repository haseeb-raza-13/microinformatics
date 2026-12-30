# Microinformatics website: build plan

Prepared 30 December 2026. Status: **Stage 0 is done and tested against MySQL 8.4. Stage 1 (design and public site) is ready for review.**

## 1. What we are building

A learning and careers platform for Microinformatics (Pvt.) Limited at microinformatics.org, covering biotechnology, bioinformatics and AI. A visitor should be able to find a course, internship or event, register, pay if needed, learn, and leave with a certificate anyone can verify.

| Who | What they get |
|---|---|
| Visitor | Courses, internships, events, chapters, company pages, certificate checker |
| Student | Account, enrolments, course materials, applications, payments, certificates |
| Instructor | Apply to teach, create courses, submit for review, see their own students |
| Hiring team | Internship openings, applicant pipeline, interview notes, decisions |
| Chapter lead | Their own chapter's members, events and applications |
| Admin | Everything: content, users, payments, certificates, CRM, reports |

## 2. What I found

### The existing website code
The April version in this folder has about 8,000 lines: public pages, login, student dashboard, admin area, courses and blog. **Recommendation: keep the project and its useful logic, replace the design and the database layer.** It is not ready to publish, because:

| Finding | What we do |
|---|---|
| Written for PostgreSQL (an external Neon database). Hostinger web/cloud plans host MySQL, not PostgreSQL | Move to Hostinger MySQL |
| Payments use Stripe, which generally does not accept Pakistan-registered merchants | Remove Stripe; build a gateway-neutral payment layer |
| Seed data contains team members and bios that look like placeholders ("Dr. Sarah Ahmed", "Muhammad Ali", "Hassan Khan", "Fatima Malik") | Remove, unless you confirm they are real |
| Admin and instructor passwords are written in the seed file | Remove before the first commit; create the admin securely |
| No email verification or login rate limiting | Add both |
| Admin course updates save any field sent, without validation | Validate every write |
| Refunded students still pass the course access check | Check enrolment status, not just existence |
| Certificates are issued when a student clicks "complete" on each lesson, with no ID or verification | New certificate system (section 6) |
| Instructor role exists but has no pages; the Instructors menu link leads nowhere | Build the instructor portal |
| No internships, events, chapters or CRM | Build them |
| Public pages are white while the dashboard is dark, with colours typed into each file | One shared design system |
| `middleware.ts` is a deprecated convention in this Next.js version | Migrate to `proxy.ts` |

### Content we can use
- **Brand:** official logo (`public/mi-logo-final.png`). It is only 461 × 158 pixels, so please find the original vector file (SVG, AI or PDF).
- **Partner and supporter logos:** NIC Faisalabad, Ignite, Beaconhouse, FFC, Founders Institute, Tech Nation Pakistan, CM Punjab, UAF, Alahad Engineers.
- **Photos:** 119 images covering NIGAB, Beaconhouse, NIC, Radio Pakistan, seminars, awards and team groups. Many are near-duplicates; roughly 20 to 25 are worth using.
- **Course material:** Python, Git & GitHub, MLOps internship, Data Science & AI Bootcamp, NGS/Bioinformatics, Machine Learning, NLP & Generative AI.
- **Company story:** milestones, the SepDX spin-off, partners and programme descriptions from your company introduction.

### Confirmed facts
| Topic | Confirmed |
|---|---|
| Students trained | 500+ |
| Head office | Amin Town, West Canal Road, Faisalabad |
| Phone | +92 339 1613132 |
| Public email | hr@microinformatics.org |
| Leadership | Haseeb Raza (CEO), Muhammad Subhan (Director Human Resource), Dr. Saeed Anwar (Director), Muhammad Rizwan Haider (Director) |

Beaconhouse International College is the Faisalabad campus. Still open: which bootcamps are open for registration.

## 3. Lessons from the reference platforms

| Platform | Worth adopting |
|---|---|
| krishnaik.in | Next-webinar countdown, live classes, step-by-step roadmaps, an instructor with a face, visible proof |
| Coursera | Clear programme types (course, certificate, specialization), partner credibility, career-goal navigation |
| Udemy | Strong course pages: outcomes, curriculum, previews, instructor, reviews. Its homepage gave me little readable text, so this is from general knowledge |
| Magnet Brains | Free education as the headline promise; simple browsing by category |

**Our difference:** none of these leads with biology and AI together, real internships, and local chapters. That should be the homepage message. We will avoid pop-ups, fake scarcity and unverified numbers.

## 4. Pages

**Public:** Home · Courses and course details · Learning paths · Internships (remote / on-site) and details · Events (webinars, seminars, conferences) and details · Chapters (Faisalabad, Lahore, Islamabad, Karachi) · Teach with us · About, Team, Partners, Gallery · Services · Research (SepDX) · Blog · Contact · Verify certificate · Privacy, Terms, Refund policy

**Student:** overview · my courses · learning page · applications · events · payments · certificates · profile

**Instructor:** overview · course builder · students · submissions · profile

**Admin / CRM:** overview · leads and inquiries · students · courses and approvals · internships and applicant board · events · chapters · payments · certificates · instructors · website content · staff and permissions · activity log

New chapters are added from the admin area, with no code changes.

## 5. Design direction

**Colours, taken from your logo**

| Use | Colour | Note |
|---|---|---|
| Brand orange | `#E06000` | Graphics, large headings, highlights |
| Button / link orange | `#D44500` | Readable with white text (4.52:1; the standard is 4.5:1) |
| Helix gold | `#E8C010` | Accents only; never text on white |
| Ink | `#14110F` | Text and dark sections |
| Warm white | `#FFFBF7` | Main background |

**Fonts:** Quicksand for headings and Nunito for text. Both have rounded letter ends, are free, and will be served from our own site.

**Animation**
- A DNA helix in the hero that assembles from data points: biology turning into data, echoing the logo.
- Sections and cards that ease in on scroll, and softly lifting course cards.
- A Pakistan map with the four chapters lighting up.
- A progress helix that fills as a student completes lessons.
- Everything respects the device's "reduce motion" setting and stays light on budget phones and slow connections.

**Quality targets:** Lighthouse 90+ on key mobile pages, WCAG AA accessibility, and layouts checked at phone, tablet and desktop sizes.

## 6. How the important parts work

### Registration and access
Email and password with verification, plus Google sign-in. Every page and action checks the user's role on the server. Staff permissions are separate, so a chapter lead cannot see payments, for example.

### Paid courses and Google Drive
1. The student enrols and pays.
2. The payment is confirmed by the gateway or, at first, by an admin.
3. The system gives that student's Google account **view-only** access to that course's Drive folder.
4. The course appears in their dashboard with an "Open materials" button.
5. Access is removed on refund or expiry by a scheduled job.

A redirect to a Drive link alone is not safe, because one student could share it with everyone. Per-student access fixes that, although no method fully stops screen recording. Students will need a Google account. Drive's sharing limits need a test with your real folders; if paid video grows, we move it to a proper video host.

### Payments
The company account is not live yet, so this comes in steps:
1. **At launch:** free enrolment.
2. **When the account opens:** bank transfer with receipt upload and admin approval.
3. **Later:** an online gateway. Candidates are **Safepay** (sandbox, Node.js SDK, webhooks) and **PayFast Pakistan** (cards, JazzCash, Raast). Fees and onboarding must be confirmed with each.

Prices are stored in PKR. Access is granted only after a payment is verified on the server, never because the browser returned to a "success" page.

### Certificates
- Decided by the owner on 30 December 2026: issued automatically as a "Certificate of Completion" when a student finishes every lesson of a course whose lessons all have content.
- Unique ID such as `MI-2027-AB12CD`, with a QR code and downloadable PDF.
- Public checker at `microinformatics.org/verify` showing name, programme, date and status (valid or revoked), and no contact details.
- Admins can issue in bulk for an event, correct, or revoke, with a record of who did it.
- **Wording:** SECP registration makes Microinformatics a registered company. It is not academic accreditation, so certificates should say "issued by Microinformatics (Pvt.) Limited" and not "SECP certified". PSEB is mentioned only once registration is complete.

### Internships and hiring
Opening → application with CV → screening → interview → offer → active → completed → certificate. The team works from a board, can filter by city, field and mode, and applicants get an email at each step. CVs are private files.

### Events
Registration, seat limits, reminder emails, attendance and certificates. Live sessions run on Zoom, Google Meet or YouTube, since Hostinger's web plans cannot host live streaming connections.

### CRM
Contact forms, applications, event registrations and enrolments link to one person record with a source, status, owner, notes and follow-up date. Your Meta ad leads can be imported from Google Sheets by CSV.

## 7. Technology

| Part | Choice | Why |
|---|---|---|
| Website and backend | Next.js 16, React 19, TypeScript | Already in the project; supported by Hostinger |
| Design | Tailwind CSS 4, Radix UI, Motion | Already mostly in place; accessible |
| Database | MySQL on Hostinger, via Prisma | Included in the hosting; no separate provider |
| Login | NextAuth, hardened | Existing code is reusable |
| Email | Hostinger mailbox (SMTP) with a send queue | Uses your own domain |
| Files | Cloudinary; private access for CVs and receipts | Already integrated |
| Scheduled work | Hostinger cron jobs | Reminders, access expiry, email queue |
| Code | Private GitHub repository | Hostinger can redeploy on each push |

**Hostinger limits we design around:** requests stop after 120 seconds, and there are no incoming WebSockets, background workers, Redis or Docker. Node.js 24 is supported. All web and cloud plans run Node.js, but the smaller ones are tight: Single allows 40 processes, Premium 80, Business 120. **Business or higher is my recommendation.** A VPS is only needed if we outgrow this.

**Security and safety:** validated input, rate limits, private uploads, secrets only in environment variables, an activity log for admin actions, database backups with a tested restore, and a staging site before anything goes live.

## 8. Build stages

You review each stage before the next begins.

| Stage | Delivers | Done when |
|---|---|---|
| **0. Setup** | Node.js installed, clean Git history, private GitHub repo, MySQL schema, test tools | Project builds and runs locally with no secrets in Git |
| **1. Design and public site** | Design system, animated homepage, all public pages, real content, SEO | You approve it on phone and desktop |
| **2. First launch** | Hostinger deployment, domain, HTTPS, contact and lead forms, email, backups | microinformatics.org is live |
| **3. Accounts and free courses** | Secure login, student dashboard, course pages, enrolment, Drive access | A test student can register and open a course |
| **4. Internships, events, chapters** | Applications, hiring board, registrations, reminders | A full application runs from apply to decision |
| **5. Certificates** | Issue, PDF, QR, public verification, revoke | A scanned certificate shows the right result |
| **6. Instructor portal and CRM** | Course builder and approvals, lead pipeline, staff roles, reports | An instructor's course goes from draft to published |
| **7. Payments** | Bank transfer approval, then gateway | Sandbox tests pass, including refunds and duplicates |
| **8. Later** | CI/CD with GitHub Actions, Urdu version, mobile app, quizzes, community | Agreed separately |

This puts a professional site live early, instead of waiting for every feature.

## 9. What I need from you

**Before Stage 1**
- Answers to the open facts in section 2
- Photos and short bios for the leadership team, and names of the chapter leads
- The original vector logo
- Confirmation that partners allow their logos on the site, and that people in the photos agree to appear

**Before Stage 2**
- Your exact Hostinger plan name
- SECP registration number and registered address, if you want them shown

**Before Stage 3**
- Google Drive links with course titles, prices and which are free

## 10. Main risks

| Risk | Response |
|---|---|
| Scope is large | Launch in stages, public site first |
| Payment account or gateway delays | Free courses and internships do not depend on it |
| Paid content being shared | Per-student access, expiry, later a video host |
| Personal data in CVs and applications | Private storage, limited staff access, clear privacy policy |
| Claims we cannot prove | Publish only numbers and partnerships you confirm |

## Sources

- [Hostinger: deploying a Node.js app](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)
- [Hostinger: MySQL with Node.js](https://www.hostinger.com/support/connecting-a-hostinger-mysql-database-to-a-node-js-application/)
- [Hostinger: Node.js limits](https://www.hostinger.com/support/hostinger-node-js-limits-for-web-and-cloud-plans/)
- [Prisma: MySQL](https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/mysql)
- [Google Drive API: permissions](https://developers.google.com/workspace/drive/api/reference/rest/v3/permissions)
- [WorldFirst: Stripe in South Asia](https://www.worldfirst.com/sasia/blog/business-banking-insights/stripe-guide-south-asia/)
- [Safepay: getting started](https://safepay.helpscoutdocs.com/article/50-starting-with-safepay-step-by-step-guide) and [Node SDK](https://www.npmjs.com/package/@sfpy/node-sdk)
- [PayFast and Raast](https://profit.pakistantoday.com.pk/2024/05/17/payfast-becomes-the-first-payment-gateway-to-enable-raast-p2m-payments-in-pakistan)
- [krishnaik.in](https://www.krishnaik.in/), [Coursera](https://www.coursera.org/), [Udemy](https://www.udemy.com/), [Magnet Brains](https://www.magnetbrains.com/)
