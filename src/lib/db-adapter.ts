import { PrismaMariaDb } from "@prisma/adapter-mariadb";

// The build has no database, so a missing URL must not break imports; queries
// made without one fail at connection time instead.
const PLACEHOLDER_URL = "mysql://placeholder:placeholder@127.0.0.1:3306/placeholder";

export function parseDatabaseUrl(raw: string | undefined) {
  const url = new URL(raw || PLACEHOLDER_URL);
  if (url.protocol !== "mysql:" && url.protocol !== "mariadb:") {
    throw new Error("DATABASE_URL must be a mysql:// or mariadb:// address");
  }
  const isLocal = ["127.0.0.1", "localhost"].includes(url.hostname);
  return {
    host: url.hostname,
    port: Number(url.port) || 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.slice(1)),
    // Shared hosting caps connections and processes, so keep the pool small.
    connectionLimit: 5,
    // MySQL 8 needs this to log in over a local, unencrypted connection.
    allowPublicKeyRetrieval: isLocal,
  };
}

export function createAdapter(rawUrl: string | undefined) {
  return new PrismaMariaDb(parseDatabaseUrl(rawUrl));
}
