import { randomUUID } from 'node:crypto';
import { prisma } from './db';

const MAX_BYTES = 6 * 1024 * 1024;
const ALLOWED = new Map([
  ['image/jpeg', '.jpg'],
  ['image/png', '.png'],
  ['image/webp', '.webp'],
  ['image/avif', '.avif'],
]);

export type UploadResult = { ok: true; url: string } | { ok: false; error: string };

/**
 * Photos live in the database, not on disk: the hosting this site runs on gives
 * each request a read-only filesystem, so a file written now is gone later.
 */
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

  const id = randomUUID().replace(/-/g, '');
  const bytes = Buffer.from(await file.arrayBuffer());
  await prisma.upload.create({
    data: { id, ext, mimeType: file.type, byteSize: bytes.length, bytes },
  });
  return { ok: true, url: `/uploads/${id}${ext}` };
}
