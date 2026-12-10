import type { Metadata } from 'next';
import Link from 'next/link';
import SignInForm from '@/components/SignInForm';

export const metadata: Metadata = { title: 'Sign in' };

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; created?: string }>;
}) {
  const { next, created } = await searchParams;

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-3xl text-sand">Sign in</h1>
      <p className="mt-2 text-sm text-muted">Welcome back.</p>
      {created ? (
        <p className="mt-4 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold">
          Account created. Sign in to continue.
        </p>
      ) : null}
      <div className="card mt-6 p-6">
        <SignInForm next={next ?? '/'} />
      </div>
      <p className="mt-3 text-sm">
        <Link href="/forgot-password" className="text-muted hover:text-gold">Forgot your password?</Link>
      </p>
      <p className="mt-4 text-sm text-muted">
        No account yet?{' '}
        <Link href="/signup" className="text-gold hover:text-gold-soft">
          Create one
        </Link>
      </p>
    </div>
  );
}
