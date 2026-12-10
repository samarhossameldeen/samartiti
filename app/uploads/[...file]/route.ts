import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, { params }: { params: Promise<{ file: string[] }> }) {
  const { file } = await params;
  const name = (file.join('/').split('/').pop() ?? '').trim();
  const id = name.replace(/\.[a-z0-9]+$/i, '');
  if (!id || id.startsWith('.')) return new Response('Not found', { status: 404 });

  const row = await prisma.upload.findUnique({ where: { id } }).catch(() => null);
  if (!row) return new Response('Not found', { status: 404 });

  return new Response(new Uint8Array(row.bytes), {
    headers: {
      'Content-Type': row.mimeType,
      'Content-Length': String(row.byteSize),
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
