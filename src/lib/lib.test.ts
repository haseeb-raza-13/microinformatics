import { isPrintableName } from "./certificate-name";
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { isExternalImage } from "../constants/images";
import { hasCourseAccess } from "./access";
import { parseDatabaseUrl } from "./db-adapter";
import { rateLimit } from "./rate-limit";
import { safeCallbackPath } from "./safe-redirect";
import { escapeHtml, slugFromTitle, toStringArray } from "./utils";
import {
  accountSchema, courseSchema, courseUpdateSchema, teamMemberSchema, uploadSchema,
} from "./validations";

const course = {
  title: "Essentials of Python", slug: "essentials-of-python",
  description: "A complete beginner Python course.", category: "AI", level: "BEGINNER", price: 0,
};

describe("course access", () => {
  it("allows active and completed students only", () => {
    expect(hasCourseAccess({ status: "ACTIVE" })).toBe(true);
    expect(hasCourseAccess({ status: "COMPLETED" })).toBe(true);
    expect(hasCourseAccess({ status: "REFUNDED" })).toBe(false);
    expect(hasCourseAccess(null)).toBe(false);
  });
});

describe("safeCallbackPath", () => {
  it("keeps local paths", () => {
    expect(safeCallbackPath("/courses/python?a=1#x")).toBe("/courses/python?a=1#x");
  });
  it.each(["https://evil.test", "//evil.test", "/\\evil.test", "javascript:alert(1)", "", null])(
    "rejects %s", (value) => expect(safeCallbackPath(value)).toBe("/dashboard")
  );
});

describe("validation", () => {
  it("fills defaults when creating but never when updating", () => {
    expect(courseSchema.parse(course).status).toBe("DRAFT");
    expect(courseUpdateSchema.parse({ title: "A new title" })).toEqual({ title: "A new title" });
  });
  it("drops fields that are not part of a course", () => {
    expect(courseUpdateSchema.parse({ instructorId: "x", id: "y" })).toEqual({});
  });
  it("requires whole rupees", () => {
    expect(courseSchema.safeParse({ ...course, price: 10.5 }).success).toBe(false);
  });
  it("accepts site images but not script links", () => {
    expect(courseSchema.safeParse({ ...course, thumbnailUrl: "/python-course/a.jpeg" }).success).toBe(true);
    expect(teamMemberSchema.safeParse({ name: "Ali", role: "Lead", linkedinUrl: "javascript:alert(1)" }).success).toBe(false);
  });
  it("normalises account emails and drops a supplied role", () => {
    expect(accountSchema.parse({ name: "Ali Khan", email: " Ali@Example.COM ", password: "12345678", role: "ADMIN" }))
      .toEqual({ name: "Ali Khan", email: "ali@example.com", password: "12345678" });
  });
  it("limits upload folders", () => {
    expect(uploadSchema.safeParse({ folder: "../other" }).success).toBe(false);
  });
});

describe("helpers", () => {
  it("knows which images Next.js may resize", () => {
    expect(["/a.png", "https://images.unsplash.com/a.jpg"].some(isExternalImage)).toBe(false);
    expect(["https://example.com/a.jpg", "https://%"].every(isExternalImage)).toBe(true);
  });
  it("rate limits, then resets", () => {
    expect([1, 2, 3].map(() => rateLimit("k", 2, 1000, 0))).toEqual([true, true, false]);
    expect(rateLimit("k", 2, 1000, 1000)).toBe(true);
  });
  it("always makes a usable web address", () => {
    expect(slugFromTitle("Intro to Python!", "post")).toBe("intro-to-python");
    expect(slugFromTitle("حیاتیات کا تعارف", "post")).toMatch(/^post-\d+$/);
  });
  it("escapes HTML in emails", () => {
    expect(escapeHtml(`<a href="x">&'`)).toBe("&lt;a href=&quot;x&quot;&gt;&amp;&#39;");
  });
  it("reads JSON lists safely", () => {
    expect(toStringArray(["a", 1, null, "b"])).toEqual(["a", "b"]);
    expect(toStringArray("a")).toEqual([]);
  });
  it("parses database addresses with encoded passwords", () => {
    expect(parseDatabaseUrl("mysql://u:p%40ss@127.0.0.1/db")).toMatchObject({
      host: "127.0.0.1", port: 3306, user: "u", password: "p@ss", database: "db",
    });
    expect(() => parseDatabaseUrl("postgresql://u:p@h/db")).toThrow(/mysql/);
  });
});

describe("certificates", () => {
  it("accepts names the font can print and refuses others", () => {
    for (const name of ["Haseeb Raza", "Dr. Ayşe O'Neill-Khan", "José Núñez"]) expect(isPrintableName(name)).toBe(true);
    for (const name of ["حسیب رضا", "Ali 😀", "x", "<b>Ali</b>"]) expect(isPrintableName(name)).toBe(false);
  });
});

describe("migrations", () => {
  // Table names ignore case on Windows but not on the Linux server.
  it("alter tables using the exact name they were created with", () => {
    const root = "prisma/migrations";
    const sql = readdirSync(root, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => readFileSync(`${root}/${d.name}/migration.sql`, "utf8"))
      .join("\n");
    const created = new Set([...sql.matchAll(/CREATE TABLE `(\w+)`/g)].map((m) => m[1]));
    for (const [, name] of sql.matchAll(/(?:ALTER TABLE|REFERENCES|DROP TABLE) `(\w+)`/g)) {
      expect(created).toContain(name);
    }
  });
});
