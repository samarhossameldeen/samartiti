import type { Metadata } from 'next';
import Link from 'next/link';
import { createAccount } from './actions';

export const metadata: Metadata = { title: 'Create account' };

const MESSAGES: Record<string, string> = {
  invalid: 'Use a real email and a password of at least 8 characters.',
  exists: 'That email already has an account. Sign in instead.',
  slow: 'Too many attempts from this connection. Try again later.',
};

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const message = error ? MESSAGES[error] ?? 'Something was not right, try again.' : null;

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-3xl text-sand">Create account</h1>
      <p className="mt-2 text-sm text-muted">Keep your orders in one place.</p>
      {message ? (
        <p className="mt-4 rounded-xl border border-maroon bg-maroon/30 px-4 py-3 text-sm text-sand">{message}</p>
      ) : null}
      <form action={createAccount} className="card mt-6 space-y-4 p-6">
        <div>
          <label className="label" htmlFor="name">Full name</label>
          <input id="name" name="name" required className="field" autoComplete="name" />
        </div>
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required className="field" autoComplete="email" />
        </div>
        <div>
          <label className="label" htmlFor="password">Password</label>
          <input id="password" name="password" type="password" required minLength={8} className="field" autoComplete="new-password" />
          <p className="mt-1 text-xs text-muted">At least 8 characters.</p>
        </div>
        <button type="submit" className="btn-gold w-full">Create account</button>
      </form>
      <p className="mt-4 text-sm text-muted">
        Already registered?{' '}
        <Link href="/signin" className="text-gold hover:text-gold-soft">Sign in</Link>
      </p>
    </div>
  );
}
