import { mkdir, readdir, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { serverEnv } from "@/lib/env";
export type UploadKind = "image" | "pdf" | "video";

// Assets are filed into a small, fixed set of human-readable folders so the media library
// on disk (and in the Docker volume) stays browsable for non-developer admins and ops —
// e.g. public/uploads/projects/<id>.webp instead of one flat dump. Add a new category here
// (and nowhere else) when a new content type starts accepting uploads.
export const UPLOAD_CATEGORIES = [
  "projects",
  "listings",
  "blog",
  "events",
  "testimonials",
  "lead-magnets",
  "misc",
] as const;
export type UploadCategory = (typeof UPLOAD_CATEGORIES)[number];

export function isUploadCategory(value: unknown): value is UploadCategory {
  return typeof value === "string" && (UPLOAD_CATEGORIES as readonly string[]).includes(value);
}

// Best-effort kind from a stored filename's extension (used by the media library, which
// reads the folder back rather than the original MIME type).
export function kindFromFilename(filename: string): UploadKind | "file" {
  const ext = filename.slice(filename.lastIndexOf(".") + 1).toLowerCase();
  if (["webp", "jpg", "jpeg", "png", "gif", "avif"].includes(ext)) {
    return "image";
  }
  if (ext === "pdf") {
    return "pdf";
  }
  if (["mp4", "webm"].includes(ext)) {
    return "video";
  }
  return "file";
}

export type MediaItem = {
  category: UploadCategory;
  filename: string;
  url: string;
  kind: UploadKind | "file";
  sizeBytes: number;
  modifiedAt: string; // ISO
};

function categoryDir(category: UploadCategory): string {
  return path.resolve(process.cwd(), serverEnv.UPLOAD_DIR, category);
}

function publicUrl(category: UploadCategory, filename: string): string {
  return `${serverEnv.UPLOAD_PUBLIC_BASE.replace(/\/+$/, "")}/${category}/${filename}`;
}

async function listCategory(category: UploadCategory): Promise<MediaItem[]> {
  const entries = await readdir(categoryDir(category), { withFileTypes: true }).catch(() => null);
  if (!entries) {
    return []; // folder not created yet
  }

  const items: MediaItem[] = [];
  for (const entry of entries) {
    if (!entry.isFile() || entry.name.startsWith(".")) {
      continue; // skip .gitkeep and any stray dirs
    }
    const stats = await stat(path.join(categoryDir(category), entry.name));
    items.push({
      category,
      filename: entry.name,
      url: publicUrl(category, entry.name),
      kind: kindFromFilename(entry.name),
      sizeBytes: stats.size,
      modifiedAt: stats.mtime.toISOString(),
    });
  }
  return items;
}

// Every stored asset, newest first within each category.
export async function listMedia(): Promise<MediaItem[]> {
  const groups = await Promise.all(UPLOAD_CATEGORIES.map((category) => listCategory(category)));
  return groups
    .flat()
    .sort((a, b) => (a.modifiedAt < b.modifiedAt ? 1 : a.modifiedAt > b.modifiedAt ? -1 : 0));
}

// A safe stored filename is a single path segment (no separators / traversal).
function isSafeFilename(filename: string): boolean {
  return filename.length > 0 && !filename.startsWith(".") && path.basename(filename) === filename;
}

export class MediaError extends Error {}

// Delete one asset. Validates the category against the allowlist and refuses anything that
// is not a plain filename, so a crafted value can never escape the uploads directory.
export async function deleteMedia(category: unknown, filename: unknown): Promise<void> {
  if (!isUploadCategory(category)) {
    throw new MediaError("Unknown media category.");
  }
  if (typeof filename !== "string" || !isSafeFilename(filename)) {
    throw new MediaError("Invalid filename.");
  }

  const target = path.join(categoryDir(category), filename);
  // Defence in depth: confirm the resolved path is still inside the category folder.
  const root = categoryDir(category);
  if (target !== path.join(root, filename) || !target.startsWith(root + path.sep)) {
    throw new MediaError("Invalid path.");
  }

  try {
    await unlink(target);
  } catch {
    throw new MediaError("File not found.");
  }
}
async function persist(category: UploadCategory, filename: string, data: Buffer): Promise<void> {
  const dir = path.resolve(process.cwd(), serverEnv.UPLOAD_DIR, category);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, filename), data);
}

export interface MediaStorage {
  persist(category: UploadCategory, filename: string, data: Buffer): Promise<void>;
  publicUrl(category: UploadCategory, filename: string): string;
  listMedia(): Promise<MediaItem[]>;
  deleteMedia(category: unknown, filename: unknown): Promise<void>;
}
export const storage: MediaStorage = { persist, publicUrl, listMedia, deleteMedia };
