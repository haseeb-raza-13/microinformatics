# Putting the site on Hostinger

Node.js apps run on Hostinger's web and cloud plans. Business or higher is recommended.
Button names below come from Hostinger's help pages (December 2026) and may change.

## 1. Check the domain

`microinformatics.org` already points to Hostinger and its email is there too. If hPanel lists an
existing website for the domain, download a backup of it first. Hostinger needs that website removed
before the domain can be used for a Node.js app. When removing it, **leave "Delete email service"
unticked**, or the mailboxes are lost.

## 2. Create the app

1. hPanel > **Websites** > **Add website** > *I need a new site* > **Web app**
2. Choose the domain `microinformatics.org`
3. **Import your Git repository** > connect GitHub > allow access to `microinformatics` only
4. Build settings: preset **Next.js**, Node **24.x**, branch **main**, package manager **npm**,
   build command **`npm run build:hosting`**
5. Add the environment variables below, then **Deploy**

| Name | Value |
|---|---|
| `NEXT_PUBLIC_APP_URL` | `https://microinformatics.org` |
| `NEXTAUTH_URL` | `https://microinformatics.org` |
| `NEXTAUTH_SECRET` | A new random value (command below). Do not reuse the local one |
| `SMTP_HOST` | `smtp.hostinger.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `hr@microinformatics.org` |
| `SMTP_PASS` | That mailbox's password |
| `ADMIN_EMAIL` | Where contact form messages should go |
| `SEED_ADMIN_EMAIL` | Email for the first administrator |
| `SEED_ADMIN_PASSWORD` | A new password, at least 12 characters |

Optional: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` (Google sign-in) and `CLOUDINARY_*` (image uploads).

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## 3. Connect the database

In the app's dashboard: **Databases** > *Hostinger MySQL* > **Create**, save the password, then
**Add to app**. This sets `DATABASE_URL` and rebuilds the site. The build creates the tables, the
first administrator and the starter courses. If it does not rebuild by itself, press **Redeploy**.

## 4. Check it

- `https://microinformatics.org/api/health` shows `{"ok":true}`
- Sign in as the administrator
- Send a contact message and confirm that the email arrives
- Register as a student, join the free course and open its materials
- Finish the course, download the certificate and scan its QR code
- Then delete `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` from the app's variables

## Afterwards

- Each push to `main` redeploys the site, including database changes.
- Turn on Hostinger's backups and test one restore. Before a large change, export the database in phpMyAdmin.
- If a deployment fails, open its log. The last command before the error shows which step broke.
