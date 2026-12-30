import { z } from "zod";
import { isPrintableName } from "./certificate-name";

// Plain z.url() also accepts schemes such as javascript:, so restrict to web links.
const webUrl = z.string().regex(/^https?:\/\/\S+$/i, "Enter a valid http(s) link").max(2000);
const optionalUrl = webUrl.optional().or(z.literal(""));
/** A web link, or a file in this site's public folder. */
const optionalAsset = z
  .string()
  .max(2000)
  .regex(/^(https?:\/\/\S+|\/(?!\/)\S*)$/i, "Enter a valid link or site path")
  .optional()
  .or(z.literal(""));
const email = z.string().trim().toLowerCase().max(190).pipe(z.email("Invalid email address"));
const slug = z.string().min(3).max(190).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens");

// ─── Auth ──────────────────────────────────────────────────────

export const loginSchema = z.object({
  email: email,
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const accountSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: email,
  password: z.string().min(8, "Password must be at least 8 characters").max(72, "Password must be 72 characters or fewer"),
});

export const registerSchema = accountSchema.extend({
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export const forgotPasswordSchema = z.object({
  email: email,
});

// ─── Contact ───────────────────────────────────────────────────

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: email,
  phone: z.string().trim().max(30).optional(),
  subject: z.string().trim().min(3, "Subject is required").max(180),
  message: z.string().trim().min(20, "Message must be at least 20 characters").max(5000),
});

// ─── Course ────────────────────────────────────────────────────

const courseFields = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters").max(180),
  slug,
  description: z.string().min(20, "Description must be at least 20 characters"),
  longDescription: z.string().optional(),
  thumbnailUrl: optionalAsset,
  previewVideoUrl: optionalUrl,
  materialsUrl: optionalUrl,
  category: z.enum(["DATA_SCIENCE", "AI", "BIOINFORMATICS", "RESEARCH"]),
  level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
  price: z.coerce.number().int("Use whole rupees").min(0).max(10_000_000),
  durationHours: z.coerce.number().min(0).optional(),
  language: z.string().max(60),
  prerequisites: z.string().optional(),
  whatYouLearn: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  featured: z.boolean(),
});

export const courseSchema = courseFields.extend({
  status: courseFields.shape.status.default("DRAFT"),
  language: courseFields.shape.language.default("English"),
  featured: courseFields.shape.featured.default(false),
});

/** No defaults here: an omitted field must stay unchanged. */
export const courseUpdateSchema = courseFields.partial();

// ─── Blog ──────────────────────────────────────────────────────

const blogPostFields = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters").max(180),
  slug,
  excerpt: z.string().min(20, "Excerpt must be at least 20 characters"),
  content: z.string().min(50, "Content is required"),
  coverImageUrl: optionalAsset,
  status: z.enum(["DRAFT", "PUBLISHED"]),
  featured: z.boolean(),
  tags: z.array(z.string()).optional(),
  category: z.string().max(100).optional(),
});

export const blogPostSchema = blogPostFields.extend({
  status: blogPostFields.shape.status.default("DRAFT"),
  featured: blogPostFields.shape.featured.default(false),
});

/** No defaults here: an omitted field must stay unchanged. */
export const blogPostUpdateSchema = blogPostFields.partial();

// ─── Service ───────────────────────────────────────────────────

const serviceFields = z.object({
  title: z.string().trim().min(3).max(180),
  slug,
  description: z.string().min(20),
  longDescription: z.string().optional(),
  iconUrl: optionalAsset,
  imageUrl: optionalAsset,
  category: z.enum(["AI_AUTOMATION", "WEB_DEVELOPMENT", "APP_DEVELOPMENT", "CONSULTING", "OTHER"]),
  featured: z.boolean(),
  order: z.coerce.number(),
});

export const serviceSchema = serviceFields.extend({
  featured: serviceFields.shape.featured.default(false),
  order: serviceFields.shape.order.default(0),
});

/** No defaults here: an omitted field must stay unchanged. */
export const serviceUpdateSchema = serviceFields.partial();

// ─── Team Member ───────────────────────────────────────────────

const teamMemberFields = z.object({
  name: z.string().trim().min(2).max(100),
  role: z.string().trim().min(2).max(100),
  bio: z.string().optional(),
  imageUrl: optionalAsset,
  linkedinUrl: optionalUrl,
  twitterUrl: optionalUrl,
  githubUrl: optionalUrl,
  order: z.coerce.number(),
  isActive: z.boolean(),
});

export const teamMemberSchema = teamMemberFields.extend({
  order: teamMemberFields.shape.order.default(0),
  isActive: teamMemberFields.shape.isActive.default(true),
});

/** No defaults here: an omitted field must stay unchanged. */
export const teamMemberUpdateSchema = teamMemberFields.partial();

// ─── Inquiry / Profile / Upload ────────────────────────────────

export const inquiryUpdateSchema = z.object({
  status: z.enum(["NEW", "IN_PROGRESS", "RESOLVED"]).optional(),
  adminNotes: z.string().max(5000).nullish(),
});

export const certificateUpdateSchema = z
  .object({
    recipientName: z.string().trim().refine(isPrintableName, "Use English letters for the name").optional(),
    revoked: z.boolean().optional(),
    reason: z.string().trim().max(500).optional(),
  })
  .refine((d) => d.recipientName !== undefined || d.revoked !== undefined, "Nothing to change");

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  bio: z.string().max(2000).optional(),
});

export const uploadSchema = z.object({
  folder: z.string().regex(/^microinformatics(\/[a-z0-9-]+)*$/).default("microinformatics"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type CourseInput = z.infer<typeof courseSchema>;
export type BlogPostInput = z.infer<typeof blogPostSchema>;
export type ServiceInput = z.infer<typeof serviceSchema>;
export type TeamMemberInput = z.infer<typeof teamMemberSchema>;
