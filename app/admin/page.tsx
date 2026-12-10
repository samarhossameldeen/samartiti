import type { Metadata } from 'next';
import Link from 'next/link';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { prisma } from '@/lib/db';
import { requireAdmin } from '@/lib/session';
import { listCategoryRows } from '@/lib/categories';
import { getSettings, SETTING_FIELDS } from '@/lib/settings';
import { formatDate, formatEGP, priceLabel } from '@/lib/money';
import {
  saveProduct,
  deleteProduct,
  uploadMedia,
  deleteMedia,
  setOrderStatus,
  markMessageHandled,
  saveCategory,
  moveCategory,
  saveSettings,
} from './actions';

export const metadata: Metadata = { title: 'Store dashboard' };
export const dynamic = 'force-dynamic';

const TABS = ['products', 'categories', 'settings', 'orders', 'subscribers', 'messages', 'media', 'resets'] as const;
type Tab = (typeof TABS)[number];

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; saved?: string; deleted?: string; error?: string; uploaded?: string }>;
}) {
  const admin = await requireAdmin();
  const params = await searchParams;
  const tab: Tab = (TABS as readonly string[]).includes(params.tab ?? '') ? (params.tab as Tab) : 'products';

  const [categories, settings, subscribers, products, orders, messages, files, resets] = await Promise.all([
    listCategoryRows(),
    getSettings(),
    prisma.subscriber.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.product.findMany({ orderBy: { id: 'desc' } }),
    prisma.order.findMany({ orderBy: { createdAt: 'desc' }, include: { items: true }, take: 50 }),
    prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' }, take: 50 }),
    readdir(path.join(process.cwd(), 'uploads')).catch(() => [] as string[]),
    prisma.passwordResetToken.findMany({
      where: { usedAt: null, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { email: true } } },
      take: 20,
    }),
  ]);

  const mediaFiles = files.filter((file) => !file.startsWith('.'));
  const baseUrl = process.env.NEXTAUTH_URL ?? '';

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-sand">Store dashboard</h1>
          <p className="mt-1 text-sm text-muted">Signed in as {admin.email}</p>
        </div>
        <Link href="/" className="btn-ghost px-4 py-2 text-sm">View site</Link>
      </div>

      <nav className="mt-6 flex flex-wrap gap-2">
        {TABS.map((item) => (
          <Link
            key={item}
            href={`/admin?tab=${item}`}
            className={`rounded-full border px-4 py-2 text-sm capitalize ${
              tab === item ? 'border-gold bg-gold/10 text-gold' : 'border-ink-line text-sand/80 hover:border-gold'
            }`}
          >
            {item}
            {item === 'messages' ? ` (${messages.filter((m) => !m.handled).length} new)` : ''}
          </Link>
        ))}
      </nav>

      {params.error ? (
        <p className="mt-4 alert-error px-4 py-3 text-sm">
          Could not save: {decodeURIComponent(params.error)}
        </p>
      ) : null}
      {params.saved || params.uploaded || params.deleted ? (
        <p className="mt-4 alert-ok px-4 py-3 text-sm">Saved.</p>
      ) : null}

      {tab === 'products' ? (
        <section className="mt-8 space-y-8">
          <div className="card p-5">
            <h2 className="font-display text-gold">Add a piece</h2>
            <p className="mt-2 text-xs text-muted">
              Prices are placeholders until you set them. Everything here is yours to edit at any time.
            </p>
            <form action={saveProduct} className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <label className="label" htmlFor="new-name">Name</label>
                <input id="new-name" name="name" required className="field" />
              </div>
              <div>
                <label className="label" htmlFor="new-category">Category</label>
                <select id="new-category" name="category" required className="field" defaultValue={categories[0]?.name}>
                  {categories.map((category) => (
                    <option key={category.id} value={category.name}>{category.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="new-price">Price in EGP</label>
                <input id="new-price" name="priceEGP" type="number" min="0" step="1" defaultValue={0} className="field" />
                <p className="mt-1 text-xs text-muted">Leave it at 0 until the price is set. The shop shows &ldquo;Price at opening&rdquo; until then.</p>
              </div>
              <div>
                <label className="label" htmlFor="new-image">Photo (upload)</label>
                <input id="new-image" name="image" type="file" accept="image/*" className="field" />
              </div>
              <div className="md:col-span-2">
                <label className="label" htmlFor="new-image-url">or image path / URL</label>
                <input id="new-image-url" name="imageUrl" className="field" placeholder="/uploads/my-photo.jpg" />
              </div>
              <div className="md:col-span-2">
                <label className="label" htmlFor="new-description">Short caption</label>
                <textarea id="new-description" name="description" rows={3} required className="field" />
              </div>
              <label className="flex items-center gap-2 text-sm text-muted">
                <input type="checkbox" name="featured" /> Show on the home page
              </label>
              <label className="flex items-center gap-2 text-sm text-muted">
                <input type="checkbox" name="active" defaultChecked /> Visible in the shop
              </label>
              <div className="md:col-span-2">
                <button type="submit" className="btn-gold">Save piece</button>
              </div>
            </form>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-sand">{products.length} pieces</h2>
            {products.map((product) => (
              <details key={product.id} className="card p-4">
                <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3 text-sm">
                  <span className="text-sand">
                    {product.name}
                    {!product.active ? <span className="ml-2 text-xs text-muted">(hidden)</span> : null}
                    {product.featured ? <span className="ml-2 text-xs text-gold">featured</span> : null}
                  </span>
                  <span className="text-muted">{product.category} · {priceLabel(product.priceEGP)}</span>
                </summary>

                <form action={saveProduct} className="mt-4 grid gap-4 md:grid-cols-2">
                  <input type="hidden" name="id" value={product.id} />
                  <div>
                    <label className="label">Name</label>
                    <input name="name" defaultValue={product.name} required className="field" />
                  </div>
                  <div>
                    <label className="label">Category</label>
                    <select name="category" defaultValue={product.category} className="field">
                      {categories.map((category) => (
                        <option key={category.id} value={category.name}>{category.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label">Price in EGP</label>
                    <input name="priceEGP" type="number" min="0" step="1" defaultValue={product.priceEGP} className="field" />
                  </div>
                  <div>
                    <label className="label">Replace photo</label>
                    <input name="image" type="file" accept="image/*" className="field" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="label">Image path</label>
                    <input name="imageUrl" defaultValue={product.imageUrl} className="field" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="label">Short caption</label>
                    <textarea name="description" rows={3} defaultValue={product.description} className="field" />
                  </div>
                  <label className="flex items-center gap-2 text-sm text-muted">
                    <input type="checkbox" name="featured" defaultChecked={product.featured} /> Featured
                  </label>
                  <label className="flex items-center gap-2 text-sm text-muted">
                    <input type="checkbox" name="active" defaultChecked={product.active} /> Visible
                  </label>
                  <div className="md:col-span-2">
                    <button type="submit" className="btn-gold px-4 py-2 text-sm">Save changes</button>
                  </div>
                </form>

                <form action={deleteProduct} className="mt-2">
                  <input type="hidden" name="id" value={product.id} />
                  <button type="submit" className="text-xs text-muted underline hover:text-sand">
                    Delete this piece
                  </button>
                </form>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {tab === 'orders' ? (
        <section className="mt-8 space-y-3">
          {orders.length === 0 ? <p className="text-sm text-muted">No orders yet.</p> : null}
          {orders.map((order) => (
            <div key={order.id} className="card p-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sand">{order.number} · {order.customerName}</p>
                  <p className="text-muted">{order.customerEmail} · {order.customerPhone}</p>
                  <p className="text-muted">{order.address}, {order.city}, {order.country}</p>
                  <p className="text-muted">{formatDate(order.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className="text-gold">{formatEGP(order.totalEGP)}</p>
                  <form action={setOrderStatus} className="mt-2 flex items-center gap-2">
                    <input type="hidden" name="id" value={order.id} />
                    <select name="status" defaultValue={order.status} className="field w-auto py-1 text-xs">
                      {['PENDING_PAYMENT', 'PAID', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map((status) => (
                        <option key={status} value={status}>{status.replace('_', ' ')}</option>
                      ))}
                    </select>
                    <button type="submit" className="btn-ghost px-3 py-1 text-xs">Update</button>
                  </form>
                </div>
              </div>
              <ul className="mt-3 space-y-1 text-muted">
                {order.items.map((item) => (
                  <li key={item.id}>{item.quantity} × {item.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ) : null}

      {tab === 'subscribers' ? (
        <section className="mt-8 space-y-3">
          <div className="card p-5">
            <h2 className="font-display text-gold">Subscribers</h2>
            <p className="mt-2 text-xs text-muted">
              Everyone who pressed &quot;Join the list&quot; on the home page. {subscribers.length} so far. Email is not
              connected yet, so copy an address to write to someone yourself.
            </p>
          </div>
          {subscribers.length === 0 ? <p className="text-sm text-muted">Nobody on the list yet.</p> : null}
          {subscribers.map((subscriber) => (
            <div key={subscriber.id} className="card flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
              <span className="text-sand">{subscriber.email}</span>
              <span className="text-xs text-muted">Joined {formatDate(subscriber.createdAt)}</span>
            </div>
          ))}
        </section>
      ) : null}

      {tab === 'messages' ? (
        <section className="mt-8 space-y-3">
          {messages.length === 0 ? <p className="text-sm text-muted">No messages yet.</p> : null}
          {messages.map((message) => (
            <div key={message.id} className="card p-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sand">{message.name} · {message.email}</p>
                <p className="text-xs text-muted">{formatDate(message.createdAt)}</p>
              </div>
              <p className="mt-2 whitespace-pre-line text-muted">{message.message}</p>
              <form action={markMessageHandled} className="mt-3">
                <input type="hidden" name="id" value={message.id} />
                <input type="hidden" name="handled" value={message.handled ? '0' : '1'} />
                <button type="submit" className="btn-ghost px-3 py-1 text-xs">
                  {message.handled ? 'Mark as new' : 'Mark as handled'}
                </button>
              </form>
            </div>
          ))}
        </section>
      ) : null}

      {tab === 'media' ? (
        <section className="mt-8 space-y-6">
          <div className="card p-5">
            <h2 className="font-display text-gold">Upload a brand or product image</h2>
            <form action={uploadMedia} className="mt-4 flex flex-wrap items-end gap-3">
              <div>
                <label className="label" htmlFor="media-file">Image file</label>
                <input id="media-file" name="file" type="file" accept="image/*" required className="field" />
              </div>
              <button type="submit" className="btn-gold">Upload</button>
            </form>
            <p className="mt-2 text-xs text-muted">JPG, PNG, WEBP or AVIF, up to 6 MB.</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {mediaFiles.map((file) => (
              <div key={file} className="card overflow-hidden text-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/uploads/${file}`} alt={file} className="h-36 w-full object-cover" />
                <div className="flex items-center justify-between gap-2 p-2">
                  <code className="truncate text-muted">/uploads/{file}</code>
                  <form action={deleteMedia}>
                    <input type="hidden" name="url" value={`/uploads/${file}`} />
                    <button type="submit" className="text-muted underline hover:text-sand">Delete</button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {tab === 'categories' ? (
        <section className="mt-8 space-y-4">
          <div className="card p-5">
            <h2 className="font-display text-gold">Categories</h2>
            <p className="mt-2 text-xs text-muted">
              Rename a category and every piece inside it moves with the new name. Use the arrows to change the
              order they appear in the menu, the home page and the footer.
            </p>
          </div>
          {categories.map((category, index) => (
            <div key={category.id} className="card flex flex-wrap items-end justify-between gap-3 p-4">
              <form action={saveCategory} className="flex flex-1 flex-wrap items-end gap-3">
                <input type="hidden" name="id" value={category.id} />
                <div className="min-w-[220px] flex-1">
                  <label className="label" htmlFor={`category-name-${category.id}`}>Category name</label>
                  <input
                    id={`category-name-${category.id}`}
                    name="name"
                    defaultValue={category.name}
                    required
                    className="field"
                  />
                </div>
                <button type="submit" className="btn-gold px-4 py-2 text-sm">Save name</button>
              </form>
              <div className="flex items-end gap-2">
                <form action={moveCategory}>
                  <input type="hidden" name="id" value={category.id} />
                  <input type="hidden" name="direction" value="up" />
                  <button type="submit" disabled={index === 0} className="btn-ghost px-3 py-2 text-sm disabled:opacity-40">
                    Move up
                  </button>
                </form>
                <form action={moveCategory}>
                  <input type="hidden" name="id" value={category.id} />
                  <input type="hidden" name="direction" value="down" />
                  <button type="submit" disabled={index === categories.length - 1} className="btn-ghost px-3 py-2 text-sm disabled:opacity-40">
                    Move down
                  </button>
                </form>
              </div>
            </div>
          ))}
        </section>
      ) : null}

      {tab === 'settings' ? (
        <section className="mt-8">
          <form action={saveSettings} className="card p-5">
            <h2 className="font-display text-gold">Store settings</h2>
            <p className="mt-2 text-xs text-muted">
              These lines appear across the whole site: the header, the home page and the footer. Change one,
              press save, and reload the site to see it.
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {SETTING_FIELDS.map((field) => (
                <div key={field.key} className={field.key === 'brandLine' ? 'md:col-span-2' : ''}>
                  <label className="label" htmlFor={`setting-${field.key}`}>{field.label}</label>
                  <input
                    id={`setting-${field.key}`}
                    name={field.key}
                    defaultValue={settings[field.key]}
                    className="field"
                  />
                  {field.hint ? <p className="mt-1 text-xs text-muted">{field.hint}</p> : null}
                </div>
              ))}
            </div>
            <button type="submit" className="btn-gold mt-6">Save settings</button>
          </form>
        </section>
      ) : null}

      {tab === 'resets' ? (
        <section className="mt-8 space-y-3">
          <p className="text-sm text-muted">
            Password reset links waiting to be sent. Email is not connected yet, so copy the link and send it
            to the customer yourself. Each link works once and expires after one hour.
          </p>
          {resets.length === 0 ? <p className="text-sm text-muted">No open requests.</p> : null}
          {resets.map((reset) => (
            <div key={reset.id} className="card p-4 text-sm">
              <p className="text-sand">{reset.user.email}</p>
              <p className="text-xs text-muted">Requested {formatDate(reset.createdAt)}</p>
              <code className="mt-2 block truncate text-xs text-gold">
                {baseUrl}/reset-password?token={reset.token}
              </code>
            </div>
          ))}
        </section>
      ) : null}
    </div>
  );
}
