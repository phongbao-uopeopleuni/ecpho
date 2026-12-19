import { prerender } from 'react-dom/static';
import { matchPath, StaticRouter } from 'react-router-dom';
import App, { pages } from './App';
import { blogPosts } from './data/blog';
import { business } from './data/business';
import { menuItems } from './data/menu';

export const origin = business.canonicalBaseUrl;
export const dishCount = menuItems.length;
export const indexable = [
  '/', '/menu', '/contact', '/gallery', '/blog',
  ...blogPosts.map(post => `/blog/${post.slug}`),
];

export function pageModule(path: string) {
  const name = Object.entries(pages).find(([, page]) => matchPath(page.path, path))?.[0];
  return name && `src/pages/${name}.tsx`;
}

export async function render(path: string, template: string) {
  // React 19 places titles, metadata and image preloads ahead of the root.
  const { prelude } = await prerender(
    <div id="root">
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </div>,
  );
  // Static rendering waits for lazy pages without emitting inline reveal scripts.
  const html = await new Response(prelude).text();
  const root = html.indexOf('<div id="root">');
  if (root < 0 || !template.includes('<!--page-head-->') || !template.includes('<div id="root"></div>')) {
    throw new Error('Missing HTML template marker');
  }
  return template
    .replace('<!--page-head-->', () => html.slice(0, root))
    .replace('<div id="root"></div>', () => html.slice(root));
}
