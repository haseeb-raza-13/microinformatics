import { NextRequest, NextResponse } from "next/server";
import { cloudinary } from "@/lib/cloudinary";
import { forbidden, getAdminSession, invalid, readJson } from "@/lib/api";
import { uploadSchema } from "@/lib/validations";

export async function POST(req: NextRequest) {
  if (!(await getAdminSession())) return forbidden();

  const parsed = uploadSchema.safeParse(await readJson(req));
  if (!parsed.success) return invalid(parsed.error);
  const { folder } = parsed.data;

  const timestamp = Math.round(new Date().getTime() / 1000);
  const paramsToSign = { folder, timestamp };

  const signature = cloudinary.utils.api_sign_request(
    paramsToSign,
    process.env.CLOUDINARY_API_SECRET ?? ""
  );

  return NextResponse.json({
    timestamp,
    signature,
    folder,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    uploadPreset: undefined,
  });
}
