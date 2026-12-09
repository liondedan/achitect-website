import Head from 'next/head';
import { absoluteUrl, siteConfig } from '../config/site';

interface SeoProps {
  /** Page title. The site name is appended unless `fullTitle` is set. */
  title: string;
  description: string;
  /** Route path, e.g. `/about`. Used for the canonical and og:url. */
  path: string;
  /** Use `title` exactly as given, without appending the site name. */
  fullTitle?: boolean;
  /** Public path of the share image. Falls back to the site default. */
  image?: string;
  /** Structured data objects to emit as JSON-LD. Undefined entries are skipped. */
  jsonLd?: Array<object | undefined>;
}

const Seo = ({ title, description, path, fullTitle, image, jsonLd = [] }: SeoProps) => {
  const pageTitle = fullTitle ? title : `${title} | ${siteConfig.name}`;
  const canonical = absoluteUrl(path);
  const shareImage = absoluteUrl(image ?? siteConfig.defaultShareImage);
  const schemas = jsonLd.filter((schema): schema is object => Boolean(schema));

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      {canonical && <meta property="og:url" content={canonical} />}
      {shareImage && <meta property="og:image" content={shareImage} />}
      <meta name="twitter:card" content={shareImage ? 'summary_large_image' : 'summary'} />

      {schemas.map((schema, index) => (
        <script
          key={`jsonld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
      ))}
    </Head>
  );
};

export default Seo;
