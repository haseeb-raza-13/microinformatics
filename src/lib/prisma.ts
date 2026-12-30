import { PrismaClient } from "@/generated/prisma/client";
import { createAdapter } from "@/lib/db-adapter";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function getClient(): PrismaClient {
  globalForPrisma.prisma ??= new PrismaClient({
    adapter: createAdapter(process.env.DATABASE_URL),
    // Never returned unless a query asks for it with omit: { materialsUrl: false }.
    // Only do that after checking enrolment or admin rights.
    omit: { course: { materialsUrl: true } },
  });
  return globalForPrisma.prisma;
}

// Connects on first use, so a missing or wrong DATABASE_URL breaks only the
// pages that need the database instead of the whole site.
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, property) {
    const client = getClient();
    const value = Reflect.get(client, property);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
