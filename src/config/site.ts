/**
 * Single source of truth for business details used across pages, metadata
 * and structured data.
 *
 * Fields left as an empty string are omitted from the rendered markup, so
 * nothing placeholder-like is ever published. Fill them in when known.
 */
export const siteConfig = {
  name: 'Wales Design',
  shortName: 'WD',
  /** The designer's own name. Shown in structured data once set. */
  ownerName: '',
  jobTitle: 'Architectural Designer',
  tagline: 'Thoughtful design for everyday life.',
  description:
    'Welsh-speaking architectural designer in Pembrokeshire and West Wales, specialising in alterations, extensions, renovations and planning permission.',
  /** Production origin with no trailing slash, e.g. https://www.example.co.uk */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? '').replace(/\/+$/, ''),
  /** Public enquiry address. Shown on the contact page once set. */
  email: '',
  phone: {
    display: '07977 579 395',
    e164: '+447977579395',
  },
  address: {
    street: 'Caerau Canol, Caerau',
    locality: 'Trefin',
    region: 'Pembrokeshire',
    postcode: 'SA62 5BT',
    country: 'GB',
  },
  areaServed: ['Pembrokeshire', 'West Wales'],
  languages: ['en', 'cy'],
  defaultShareImage: '/wales-architect.jpg',
} as const;

export const navLinks = [
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/process', label: 'Process' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
] as const;

/** Absolute URL for a path, or undefined when the site URL isn't configured. */
export const absoluteUrl = (path = '/'): string | undefined =>
  siteConfig.url ? `${siteConfig.url}${path === '/' ? '' : path}` : undefined;

/** Removes empty strings, empty arrays and undefined values from a schema object. */
const prune = <T extends Record<string, unknown>>(obj: T): Partial<T> =>
  Object.fromEntries(
    Object.entries(obj).filter(
      ([, value]) =>
        value !== undefined && value !== '' && !(Array.isArray(value) && value.length === 0)
    )
  ) as Partial<T>;

export const businessSchema = () =>
  prune({
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.name,
    description: siteConfig.description,
    url: absoluteUrl('/'),
    image: absoluteUrl(siteConfig.defaultShareImage),
    telephone: siteConfig.phone.e164,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postcode,
      addressCountry: siteConfig.address.country,
    },
    areaServed: [...siteConfig.areaServed],
    knowsLanguage: [...siteConfig.languages],
  });

/** Person schema for the About page. Returns undefined until a name is set. */
export const personSchema = (imagePath?: string) =>
  siteConfig.ownerName
    ? prune({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: siteConfig.ownerName,
        jobTitle: siteConfig.jobTitle,
        image: imagePath ? absoluteUrl(imagePath) : undefined,
        url: absoluteUrl('/about'),
        worksFor: { '@type': 'Organization', name: siteConfig.name },
        knowsLanguage: [...siteConfig.languages],
      })
    : undefined;
