/** @type {import('next-sitemap').IConfig} */
module.exports = {
  // Set NEXT_PUBLIC_SITE_URL in the hosting environment. The generated
  // robots.txt and sitemap files are build output and are not committed.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || 'http://localhost:3000',
  generateRobotsTxt: true,
};
