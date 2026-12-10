'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';

export default function SignInForm({ next }: { next: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <form
      className="space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        setBusy(true);
        setError(null);
        const data = new FormData(event.currentTarget);
        const result = await signIn('credentials', {
          email: String(data.get('email') ?? ''),
          password: String(data.get('password') ?? ''),
          redirect: false,
        });
        setBusy(false);
        if (result?.error) {
          setError('Email or password is not right.');
          return;
        }
        router.push(next);
        router.refresh();
      }}
    >
      {error ? (
        <p className="rounded-xl border border-maroon bg-maroon/30 px-4 py-3 text-sm text-sand">{error}</p>
      ) : null}
      <div>
        <label className="label" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required className="field" autoComplete="email" />
      </div>
      <div>
        <label className="label" htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required className="field" autoComplete="current-password" />
      </div>
      <button type="submit" className="btn-gold w-full" disabled={busy}>
        {busy ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
