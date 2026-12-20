export const DEFAULT_WORDPRESS_URL = 'https://acca.etsfabrom.com';

export function wordpressUrls(configuredUrl = DEFAULT_WORDPRESS_URL) {
  const url = new URL(configuredUrl);
  if (url.protocol !== 'https:' && url.hostname !== 'localhost') {
    throw new Error('L’adresse WordPress doit utiliser HTTPS.');
  }
  const siteUrl = `${url.origin}${url.pathname.replace(/\/$/, '').replace(/\/wp-json(?:\/oredy-class\/v1)?$/, '')}`;
  return {
    apiUrl: `${siteUrl}/wp-json/oredy-class/v1`,
    adminUrl: `${siteUrl}/wp-admin/`,
  };
}