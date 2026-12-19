import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { blogPosts } from './data/blog';
import { business } from './data/business';
import { menuItems } from './data/menu';

export const origin = business.canonicalBaseUrl;
export const dishCount = menuItems.length;
export const indexable = [
  '/', '/menu', '/contact', '/gallery', '/blog',
  ...blogPosts.map(post => `/blog/${post.slug}`),
];

export function render(path: string, template: string) {
  // React 19 places titles, metadata and image preloads ahead of the root.
  const html = renderToString(
    <div id="root">
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </div>,
  );
  const root = html.indexOf('<div id="root">');
  if (root < 0 || !template.includes('<!--page-head-->') || !template.includes('<div id="root"></div>')) {
    throw new Error('Missing HTML template marker');
  }
  return template
    .replace('<!--page-head-->', () => html.slice(0, root))
    .replace('<div id="root"></div>', () => html.slice(root));
}
