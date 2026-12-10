import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Outside public/ on purpose: files added after the build are not picked up by the
// static file map, so they are served by app/uploads/[...file]/route.ts instead.
export const UPLOAD_DIR = path.join(process.cwd(), 'uploads');
const MAX_BYTES = 6 * 1024 * 1024;
const ALLOWED = new Map([
  ['image/jpeg', '.jpg'],
  ['image/png', '.png'],
  ['image/webp', '.webp'],
  ['image/avif', '.avif'],
]);

export type UploadResult = { ok: true; url: string } | { ok: false; error: string };

export async function saveUpload(file: File | null): Promise<UploadResult> {
  if (!file || typeof file === 'string' || file.size === 0) {
    return { ok: false, error: 'No file received.' };
  }
  if (file.size > MAX_BYTES) {
    return { ok: false, error: 'Image is larger than 6 MB.' };
  }
  const ext = ALLOWED.get(file.type);
  if (!ext) {
    return { ok: false, error: 'Only JPG, PNG, WEBP or AVIF images are allowed.' };
  }

  await mkdir(UPLOAD_DIR, { recursive: true });
  const name = `${randomUUID()}${ext}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(UPLOAD_DIR, name), bytes);
  return { ok: true, url: `/uploads/${name}` };
}
