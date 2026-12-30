import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { invalid, readJson, tooManyRequests, writeError } from "@/lib/api";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { accountSchema } from "@/lib/validations";

export async function POST(req: NextRequest) {
  const ip = clientIp((name) => req.headers.get(name));
  // A visitor can fake the address header, so there is also a limit for everyone together.
  if (!rateLimit(`register:${ip}`, 20, 60 * 60 * 1000) || !rateLimit("register:all", 200, 60 * 60 * 1000)) return tooManyRequests();

  const parsed = accountSchema.safeParse(await readJson(req));
  if (!parsed.success) return invalid(parsed.error);
  const { name, email, password } = parsed.data;

  try {
    const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (existing) return NextResponse.json({ error: "Email already in use." }, { status: 409 });

    const user = await prisma.user.create({
      data: { name, email, password: await bcrypt.hash(password, 12), role: "STUDENT" },
      select: { id: true, name: true, email: true, role: true },
    });
    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    return writeError(error);
  }
}
