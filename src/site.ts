export const siteName = 'Melissa Marks Photography';

export function sitePath(path = '') {
  return `${import.meta.env.BASE_URL}${path}`;
}

export const siteLinks = {
  home: { label: 'Home', href: sitePath() },
  services: { label: 'Services', href: sitePath('services/') },
  packages: { label: 'Packages', href: sitePath('packages/') },
  portfolio: { label: 'Portfolio', href: sitePath('portfolio/') },
  about: { label: 'About', href: sitePath('about/') },
  contact: { label: 'Discuss your project', href: sitePath('contact/') },
} as const;

export type SitePage = keyof typeof siteLinks;

export const email = 'melissajomarks@gmail.com';
export const phone = { label: '202-329-2645', href: 'tel:+12023292645' };
export const instagram = 'https://instagram.com/melissamarksphoto';
