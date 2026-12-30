import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export { cloudinary };

export function getPublicId(url: string): string {
  const parts = url.split("/upload/");
  if (parts.length < 2) return "";
  const withExt = parts[1];
  return withExt.replace(/\.[^/.]+$/, "");
}
