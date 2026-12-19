import { MotionConfig } from 'motion/react';
import { Link, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';
import { BaseLayout } from './layouts/BaseLayout';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { Gallery } from './pages/Gallery';
import { Blog } from './pages/Blog';
import { BlogPostDetail } from './pages/BlogPostDetail';
import { Contact } from './pages/Contact';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { redirects } from '../vercel.json';
import { ScrollToTop } from './components/ScrollToTop';

function Fallback() {
  const { pathname, search } = useLocation();
  const redirect = redirects.find(rule => rule.source === pathname.replace(/\/+$/, ''));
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

function App() {
  const location = useLocation();
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <ScrollToTop />
        <BaseLayout>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPostDetail notFound={<NotFound />} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<Fallback />} />
          </Routes>
        </BaseLayout>
        <Analytics />
      </MotionConfig>
    </HelmetProvider>
  );
}

export default App;
