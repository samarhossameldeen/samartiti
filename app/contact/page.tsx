import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { site } from '@/lib/site';
import { getSettings } from '@/lib/settings';
import { sendMessage } from './actions';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Questions about a piece, shipping or an order? Message SAMARTITI.',
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string }>;
}) {
  const settings = await getSettings();
  const { sent, error } = await searchParams;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="font-display text-3xl text-sand">Contact us</h1>
      <p className="mt-2 max-w-xl text-sm text-muted">
        Ask about a piece, shipping to your country, or an order you already placed. We answer every
        message, usually within one working day.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="card p-6">
          {sent ? (
            <p className="mb-4 alert-ok px-4 py-3 text-sm">
              Thank you, your message is with us. We will reply by email.
            </p>
          ) : null}
          {error ? (
            <p className="mb-4 alert-error px-4 py-3 text-sm">
              Please fill in your name, a valid email and a message.
            </p>
          ) : null}

          <form action={sendMessage} className="space-y-4">
            <div>
              <label className="label" htmlFor="name">Your name</label>
              <input id="name" name="name" required className="field" />
            </div>
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required className="field" />
            </div>
            <div>
              <label className="label" htmlFor="message">Message</label>
              <textarea id="message" name="message" required rows={6} className="field" />
            </div>
            <button type="submit" className="btn-gold w-full">Send message</button>
          </form>
        </div>

        <div className="space-y-4">
          <div className="card p-6">
            <h2 className="font-display text-lg text-gold">Reach us directly</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {settings.footerEmail ? (
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-gold" />
                  <a href={`mailto:${settings.footerEmail}`} className="hover:text-sand">{settings.footerEmail}</a>
                </li>
              ) : null}
              {site.phone ? (
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 text-gold" />
                  <a href={`tel:${site.phone.replace(/\s+/g, '')}`} className="hover:text-sand">{site.phone}</a>
                </li>
              ) : null}
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-gold" />
                <span>
                  {site.address ? `${site.address}, ` : ''}
                  {site.city}, {site.country}
                </span>
              </li>
            </ul>
          </div>

          <div className="card p-6 text-sm text-muted">
            <h2 className="font-display text-lg text-gold">Before you write</h2>
            <p className="mt-3">
              For an existing order, include the order number (it starts with SM-) so we can find it fast.
            </p>
            <p className="mt-3">
              Messages are stored in the store dashboard, so nothing gets lost in a mailbox.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
