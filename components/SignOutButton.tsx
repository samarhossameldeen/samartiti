'use client';

import { signOut } from 'next-auth/react';

export default function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: '/' })}
      className="rounded-full border border-ink-line px-3 py-2 text-xs text-muted hover:border-gold hover:text-sand"
    >
      Sign out
    </button>
  );
}
