import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import type { ReadableOptions } from 'node:stream';
import { UPLOAD_DIR } from '@/lib/uploads';

const TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
};

function stream(file: string, options?: ReadableOptions) {
  return createReadStream(file, options);
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string[] }> }) {
  const { file } = await params;
  const name = path.basename(file.join('/'));
  if (!name || name.startsWith('.')) return new Response('Not found', { status: 404 });

  const full = path.join(UPLOAD_DIR, name);
  if (!full.startsWith(UPLOAD_DIR)) return new Response('Not found', { status: 404 });

  const info = await stat(full).catch(() => null);
  if (!info || !info.isFile()) return new Response('Not found', { status: 404 });

  const type = TYPES[path.extname(name).toLowerCase()] ?? 'application/octet-stream';
  const body = stream(full) as unknown as ReadableStream;
  return new Response(body, {
    headers: {
      'Content-Type': type,
      'Content-Length': String(info.size),
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
