import type { Metadata } from 'next';
import Link from 'next/link';
import { resetPassword } from './actions';

export const metadata: Metadata = { title: 'Choose a new password' };

const MESSAGES: Record<string, string> = {
  short: 'Use at least 8 characters.',
  slow: 'Too many tries. Wait a few minutes and try again.',
  invalid: 'That link is not valid any more. Request a new one.',
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; error?: string }>;
}) {
  const { token, error } = await searchParams;
  const message = error ? MESSAGES[error] ?? 'Something was not right.' : null;

  if (!token) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <h1 className="font-display text-3xl text-sand">Choose a new password</h1>
        <p className="mt-4 rounded-xl border border-maroon bg-maroon/30 px-4 py-3 text-sm text-sand">
          This page needs a reset link.
        </p>
        <Link href="/forgot-password" className="btn-gold mt-5">Request a link</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-3xl text-sand">Choose a new password</h1>
      {message ? (
        <p className="mt-4 rounded-xl border border-maroon bg-maroon/30 px-4 py-3 text-sm text-sand">{message}</p>
      ) : null}
      <form action={resetPassword} className="card mt-6 space-y-4 p-6">
        <input type="hidden" name="token" value={token} />
        <div>
          <label className="label" htmlFor="password">New password</label>
          <input id="password" name="password" type="password" required minLength={8} className="field" autoComplete="new-password" />
        </div>
        <button type="submit" className="btn-gold w-full">Save new password</button>
      </form>
    </div>
  );
}
