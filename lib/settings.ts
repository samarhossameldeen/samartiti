import { prisma } from './db';

/**
 * Everything the owner can change from the dashboard. The values here are only
 * fallbacks: the saved values in the database win, and anything she clears falls
 * back to these so the site never shows an empty header or footer.
 */
export const DEFAULT_SETTINGS = {
  brandName: 'SAMARTITI',
  brandLine: 'Egyptian pieces, made in Egypt. Shipped from Cairo.',
  footerEmail: '',
  xHandle: '@samartitieg',
  shipsLine: 'Ships from Cairo',
  questionsLine: 'Questions welcome',
};

export type SiteSettings = typeof DEFAULT_SETTINGS;
export type SettingKey = keyof SiteSettings;

export const SETTING_FIELDS: { key: SettingKey; label: string; hint?: string }[] = [
  { key: 'brandName', label: 'Brand name', hint: 'Shown in the header, the footer and the browser tab.' },
  { key: 'brandLine', label: 'Line under the brand name', hint: 'One short line, shown in the footer and on the home page.' },
  {
    key: 'footerEmail',
    label: 'Email address (optional)',
    hint: 'Leave this empty to keep the email hidden. Add your new address here once you have it.',
  },
  { key: 'xHandle', label: 'X (Twitter) handle', hint: 'For example @samartitieg. Leave empty to hide it.' },
  { key: 'shipsLine', label: 'First short line on the home page', hint: 'Sits next to the shipping icon.' },
  { key: 'questionsLine', label: 'Second short line on the home page', hint: 'Sits next to the mail icon.' },
];

export async function getSettings(): Promise<SiteSettings> {
  const settings = { ...DEFAULT_SETTINGS };
  try {
    const rows = await prisma.setting.findMany();
    for (const row of rows) {
      if (!(row.key in settings)) continue;
      const value = row.value.trim();
      if (value) settings[row.key as SettingKey] = value;
    }
  } catch {
    // Database not migrated yet: the fallbacks are already the right copy.
  }
  return settings;
}

export function xUrl(handle: string): string {
  const clean = handle.replace(/^https?:\/\/(www\.)?x\.com\//i, '').replace(/^@/, '').replace(/\/+$/, '');
  return clean ? `https://x.com/${clean}` : '';
}

export function xLabel(handle: string): string {
  const clean = handle.replace(/^https?:\/\/(www\.)?x\.com\//i, '').replace(/\/+$/, '');
  if (!clean) return '';
  return clean.startsWith('@') ? clean : `@${clean}`;
}
