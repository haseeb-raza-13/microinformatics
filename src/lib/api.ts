import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import type { ZodError } from "zod";
import { authOptions } from "@/lib/auth";

export async function getAdminSession() {
  const session = await getServerSession(authOptions);
  return session?.user.role === "ADMIN" ? session : null;
}

export const forbidden = () => NextResponse.json({ error: "Forbidden" }, { status: 403 });
export const notFoundResponse = () => NextResponse.json({ error: "Not found" }, { status: 404 });
export const tooManyRequests = () =>
  NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });

export const invalid = (error: ZodError) =>
  NextResponse.json({ error: error.issues[0]?.message ?? "Invalid data" }, { status: 422 });

/** Malformed JSON becomes null, which every schema rejects. */
export async function readJson(req: Request): Promise<unknown> {
  return req.json().catch(() => null);
}

export function getPagination(params: URLSearchParams, defaultLimit = 12) {
  const toInt = (value: string | null, fallback: number) => {
    const n = Number.parseInt(value ?? "", 10);
    return Number.isFinite(n) && n > 0 ? n : fallback;
  };
  const page = Math.min(toInt(params.get("page"), 1), 10_000);
  const limit = Math.min(toInt(params.get("limit"), defaultLimit), 50);
  return { page, limit, skip: (page - 1) * limit };
}

/** Turns expected database errors into clear responses. */
export function writeError(error: unknown) {
  const code = (error as { code?: string } | null)?.code;
  if (code === "P2025") return notFoundResponse();
  if (code === "P2002") return NextResponse.json({ error: "That already exists." }, { status: 409 });
  if (code === "P2003")
    return NextResponse.json({ error: "Other records still depend on this item." }, { status: 409 });
  console.error(error);
  return NextResponse.json({ error: "Internal server error" }, { status: 500 });
}
