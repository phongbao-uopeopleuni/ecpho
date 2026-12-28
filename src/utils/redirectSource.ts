// Express 5 does not accept Vercel's path-to-regexp v6 custom parameter syntax.
export function redirectSource(source: string): string | RegExp {
  const slug = /^\/home-page\/:slug\(([-A-Za-z0-9%\[\]]+)\)$/.exec(source);
  return slug ? new RegExp(`^/home-page/${slug[1]}$`) : source;
}
