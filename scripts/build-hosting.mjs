// Build command for Hostinger, where npm commands cannot be run by hand:
// updates the database, adds starter content if asked, then builds the site.
import { execSync } from "node:child_process";
const run = (command) => execSync(command, { stdio: "inherit" });

run("npx prisma generate");
if (process.env.DATABASE_URL) {
  run("npx prisma migrate deploy");
  run("npx tsx prisma/seed.ts --if-configured");
} else {
  console.warn("\nDATABASE_URL is not set: building without a database. Connect one and redeploy.\n");
}
run("npx next build");
