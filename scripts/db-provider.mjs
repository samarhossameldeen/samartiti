// The shop runs on SQLite on your own computer and on Postgres in the cloud.
// This switches the Prisma provider to match the DATABASE_URL you have, so the
// same code works in both places with nothing to edit by hand.
import { readFileSync, writeFileSync } from 'node:fs';

const file = 'prisma/schema.prisma';
const url = process.env.DATABASE_URL ?? '';
const wanted = url.startsWith('postgres://') || url.startsWith('postgresql://') ? 'postgresql' : 'sqlite';

const schema = readFileSync(file, 'utf8');
const next = schema.replace(/provider\s*=\s*"(sqlite|postgresql)"/, `provider = "${wanted}"`);
if (next !== schema) writeFileSync(file, next);
console.log(`prisma provider: ${wanted}`);
