import { NextAuthOptions, type Session } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validations";

const LOGIN_WINDOW_MS = 15 * 60 * 1000;

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as NextAuthOptions["adapter"],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) throw new Error("Invalid email or password");
        const { email, password } = parsed.data;

        const headers = req.headers as Record<string, string | undefined> | undefined;
        const ip = clientIp((name) => headers?.[name]);
        const allowed = [
          rateLimit(`login:ip:${ip}`, 60, LOGIN_WINDOW_MS),
          rateLimit(`login:email:${email}`, 20, LOGIN_WINDOW_MS),
        ].every(Boolean);
        if (!allowed) throw new Error("Too many attempts. Please try again later.");

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user || !user.password) {
          throw new Error("Invalid email or password");
        }

        const passwordMatch = await bcrypt.compare(
          password,
          user.password
        );

        if (!passwordMatch) {
          throw new Error("Invalid email or password");
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
        };
      },
    }),
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [
          GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          }),
        ]
      : []),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      // Read these every time, so a new name shows and removed access works immediately.
      if (token.id) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id },
          select: { role: true, name: true },
        });
        token.role = dbUser?.role;
        token.name = dbUser?.name;
        if (!dbUser) token.id = undefined;
      }
      return token;
    },
    async session({ session, token }) {
      // An empty session counts as signed out. This happens when the account was deleted.
      if (!token.id) return {} as Session;
      session.user.id = token.id;
      session.user.name = token.name;
      session.user.role = token.role ?? "";
      return session;
    },
  },
};
