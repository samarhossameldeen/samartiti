import type { Metadata } from 'next';
import Link from 'next/link';
import { requestReset } from './actions';

export const metadata: Metadata = { title: 'Reset password' };

export default async function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string }>;
}) {
  const { sent } = await searchParams;

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-3xl text-sand">Reset password</h1>
      {sent ? (
        <p className="mt-4 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold">
          If that email has an account, a reset link is waiting for you. We send it by hand at the moment,
          usually within one working day.
        </p>
      ) : (
        <p className="mt-2 text-sm text-muted">Enter the email on your account and we will send a reset link.</p>
      )}

      <form action={requestReset} className="card mt-6 space-y-4 p-6">
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required className="field" autoComplete="email" />
        </div>
        <button type="submit" className="btn-gold w-full">Request a reset link</button>
      </form>

      <p className="mt-4 text-sm text-muted">
        <Link href="/signin" className="text-gold hover:text-gold-soft">Back to sign in</Link>
      </p>
    </div>
  );
}
