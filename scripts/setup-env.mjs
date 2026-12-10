// Creates .env.local the first time you run "npm run setup", so there is nothing
// to fill in by hand. Existing files are never overwritten.
import { existsSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';

if (existsSync('.env.local')) {
  console.log('.env.local already exists, left as it is');
} else {
  const secret = randomBytes(32).toString('hex');
  writeFileSync(
    '.env.local',
    [
      '# Local settings for running the shop on your own computer.',
      'DATABASE_URL="file:./dev.db"',
      'NEXTAUTH_URL="http://localhost:3000"',
      `NEXTAUTH_SECRET="${secret}"`,
      '',
      '# The login you use for the dashboard on your own computer.',
      'ADMIN_EMAIL="admin@samartiti.local"',
      'ADMIN_PASSWORD="samartiti123"',
      'ADMIN_NAME="Store owner"',
      '',
    ].join('\n'),
  );
  console.log('.env.local created');
}
