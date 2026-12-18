import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";
import { RowDataPacket } from "mysql2";
import path from "path";
import { mkdir, writeFile, unlink } from "fs/promises";
import sharp from "sharp";

export const POST = async (request: NextRequest) => {
  try {
    const data = await request.formData();
    const uuid = data.get("uuid")?.toString().trim();
    const item = data.get("file") as File | null;

    if (!uuid || !item) {
      return NextResponse.json(
        { message: "UUID and file are required" },
        { status: 400 }
      );
    }

    // Sanitize uuid to prevent path traversal
    const safeUuid = path.basename(uuid);
    const ext = path.extname(item.name || "");
    const newName = `${safeUuid}-${Date.now()}.webp`;

    const uploadDir = path.join(process.cwd(), "public", "uploads", "profile");
    const newFilePath = path.join(uploadDir, newName);

    // 1. Fetch the existing filename from the database first
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT img_url FROM users WHERE uuid = ?",
      [safeUuid]
    );

    const oldFileName = rows[0]?.img_url;

    // 2. Unlink the old file if it exists (even if the extension changed)
    if (oldFileName) {
      const oldFilePath = path.join(uploadDir, path.basename(oldFileName));
      try {
        await unlink(oldFilePath);
      } catch (err: any) {
        // Ignore ENOENT (file already missing on disk), log other errors
        if (err.code !== "ENOENT") {
          console.error("Failed to remove old profile picture:", err);
        }
      }
    }

    // 3. Ensure directory exists and write the new file
    await mkdir(uploadDir, { recursive: true });
    const buffer = Buffer.from(await item.arrayBuffer());
    // Resize to max 1200px width (maintaining aspect ratio) & compress to WebP
    const optimizedBuffer = await sharp(buffer)
      .resize({ width: 600, withoutEnlargement: true })
      .webp({ quality: 100 })
      .toBuffer();

    await writeFile(newFilePath, optimizedBuffer);

    // 4. Await the database update
    await pool.query("UPDATE users SET img_url = ? WHERE uuid = ?", [
      newName,
      safeUuid,
    ]);

    return NextResponse.json(
      { message: "Profile Picture Updated", fileName: newName },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating profile picture:", error);
    return NextResponse.json(
      { message: "Failed to update profile picture" },
      { status: 500 }
    );
  }
};
