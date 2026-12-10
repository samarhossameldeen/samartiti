import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions, type SessionUser } from './auth';

export async function currentUser(): Promise<SessionUser | null> {
  const session = await getServerSession(authOptions);
  const user = session?.user as SessionUser | undefined;
  return user ?? null;
}

export async function requireAdmin(next = '/admin'): Promise<SessionUser> {
  const user = await currentUser();
  if (!user) redirect(`/signin?next=${encodeURIComponent(next)}`);
  if (user.role !== 'ADMIN') redirect('/');
  return user;
}
