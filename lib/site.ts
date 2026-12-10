export const site = {
  name: 'SAMARTITI',
  email: process.env.SITE_EMAIL ?? 'samartety1@gmail.com',
  // Set these two in the environment before launch. They are required for the
  // payment provider's approval, and they are left empty rather than invented.
  phone: process.env.SITE_PHONE ?? '',
  address: process.env.SITE_ADDRESS ?? '',
  city: process.env.SITE_CITY ?? 'Cairo',
  country: 'Egypt',
  x: 'https://x.com/samartitieg',
  returnWindowDays: 14,
};
