import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { isRequestAuthenticated } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/storage";

interface MediaManifestRecord {
  hash: string;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
}

const ALLOWED_EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "video/mp4": "mp4",
  "video/webm": "webm",
};

const MAX_SIZE_BYTES = 15 * 1024 * 1024; // 15MB

export async function POST(req: NextRequest) {
  try {
    if (!isRequestAuthenticated()) {
      return NextResponse.json(
        { ok: false, error: "Unauthorized. Please log in to CMS admin." },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "No media file uploaded." },
        { status: 400 }
      );
    }

    const ext = ALLOWED_EXTENSIONS[file.type];
    if (!ext) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unsupported file type. Allowed: JPG, PNG, WEBP, GIF, MP4, WEBM.",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { ok: false, error: "File size exceeds 15MB limit." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const hash = crypto.createHash("sha256").update(buffer).digest("hex").slice(0, 16);

    // Check existing manifest to prevent duplicate media uploads
    const manifest = await readStore<MediaManifestRecord[]>("media-manifest", []);
    const duplicate = manifest.find((m) => m.hash === hash);
    if (duplicate) {
      return NextResponse.json({
        ok: true,
        deduplicated: true,
        url: duplicate.url,
        mediaType: duplicate.mimeType.startsWith("video/") ? "video" : "photo",
      });
    }

    const filename = `${hash}.${ext}`;
    const supabaseUrl =
      process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supabaseBucket = process.env.SUPABASE_STORAGE_BUCKET || "media";

    let url = `/uploads/${filename}`;
    if (supabaseUrl && supabaseKey) {
      const base = supabaseUrl.replace(/\/+$/, "");
      const uploadRes = await fetch(
        `${base}/storage/v1/object/${encodeURIComponent(supabaseBucket)}/${filename}`,
        {
          method: "POST",
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            "Content-Type": file.type,
            "x-upsert": "true",
          },
          body: buffer,
        }
      );
      if (!uploadRes.ok) {
        const errText = await uploadRes.text();
        throw new Error(`Supabase Storage upload failed (${uploadRes.status}): ${errText}`);
      }
      url = `${base}/storage/v1/object/public/${encodeURIComponent(supabaseBucket)}/${filename}`;
    } else {
      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      await fs.mkdir(uploadsDir, { recursive: true });
      await fs.writeFile(path.join(uploadsDir, filename), buffer);
    }

    manifest.push({
      hash,
      url,
      filename,
      mimeType: file.type,
      size: file.size,
      uploadedAt: new Date().toISOString(),
    });
    await writeStore("media-manifest", manifest);

    return NextResponse.json({
      ok: true,
      deduplicated: false,
      url,
      mediaType: file.type.startsWith("video/") ? "video" : "photo",
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Media upload failed (use an external HTTPS URL if deployed on a read-only serverless host).",
      },
      { status: 500 }
    );
  }
}
