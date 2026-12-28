import { lazy } from 'react';
import { LazyMotion, domAnimation, MotionConfig } from 'motion/react';
import { Link, Navigate, useLocation, useRoutes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';
import { BaseLayout } from './layouts/BaseLayout';
import './pages/Menu.css';
import { redirects } from '../vercel.json';
import { ScrollToTop } from './components/ScrollToTop';
import { redirectSource } from './utils/redirectSource';

function Fallback() {
  const { pathname, search } = useLocation();
  const path = pathname.replace(/\/+$/, '');
  const redirect = redirects.find(rule => {
    const source = redirectSource(rule.source);
    return typeof source === 'string' ? source === path : source.test(path);
  });
  if (redirect) {
    const [path, anchor] = redirect.destination.split('#');
    return <Navigate to={{ pathname: path, search, hash: anchor ? `#${anchor}` : '' }} replace />;
  }
  return <NotFound />;
}

const NotFound = () => (
  <div className="py-40 text-center flex flex-col items-center justify-center min-h-[60vh] bg-brand-cream">
    <title>Page not found | EC Phở</title>
    <meta name="robots" content="noindex" />
    <h1 className="text-8xl font-serif text-brand-green mb-4 tracking-tighter italic">404</h1>
    <p className="text-xl text-brand-dark/60 mb-10 font-light">Oops! This bowl seems to be empty.</p>
    <Link to="/" className="px-8 py-3 bg-brand-green text-white rounded-full font-bold uppercase text-xs tracking-widest hover:bg-brand-dark transition-all">
      Return to Warmth
    </Link>
  </div>
);

const Home = lazy(() => import('./pages/Home').then(mod => ({ default: mod.Home })));
const Menu = lazy(() => import('./pages/Menu').then(mod => ({ default: mod.Menu })));
const Gallery = lazy(() => import('./pages/Gallery').then(mod => ({ default: mod.Gallery })));
const Blog = lazy(() => import('./pages/Blog').then(mod => ({ default: mod.Blog })));
const BlogPostDetail = lazy(() => import('./pages/BlogPostDetail').then(mod => ({ default: mod.BlogPostDetail })));
const Contact = lazy(() => import('./pages/Contact').then(mod => ({ default: mod.Contact })));
const Privacy = lazy(() => import('./pages/Privacy').then(mod => ({ default: mod.Privacy })));
const Terms = lazy(() => import('./pages/Terms').then(mod => ({ default: mod.Terms })));

// Use the same route definitions to preload the active page during prerendering.
export const pages = {
  Home: { path: '/', element: <Home /> },
  Menu: { path: '/menu', element: <Menu /> },
  Gallery: { path: '/gallery', element: <Gallery /> },
  Blog: { path: '/blog', element: <Blog /> },
  BlogPostDetail: { path: '/blog/:slug', element: <BlogPostDetail notFound={<NotFound />} /> },
  Contact: { path: '/contact', element: <Contact /> },
  Privacy: { path: '/privacy', element: <Privacy /> },
  Terms: { path: '/terms', element: <Terms /> },
};

const routes = [...Object.values(pages), { path: '*', element: <Fallback /> }];

function App() {
  const location = useLocation();
  const content = useRoutes(routes, location);
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation} strict>
          <ScrollToTop />
          <BaseLayout>{content}</BaseLayout>
        </LazyMotion>
        <Analytics />
      </MotionConfig>
    </HelmetProvider>
  );
}

export default App;
