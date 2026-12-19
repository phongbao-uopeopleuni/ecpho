import { Helmet } from 'react-helmet-async';
import { defaultSEO } from '../../data/seo';
import { business } from '../../data/business';
import { useLocation } from 'react-router-dom';
import { absoluteAssetUrl } from '../../utils/assets';

interface SEOHeadProps {
  title?: string;
  appendBrand?: boolean;
  description?: string;
  keywords?: string[];
  image?: string;
  article?: boolean;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

export const SEOHead = ({ title, appendBrand = true, description, keywords, image, article, schema }: SEOHeadProps) => {
  const location = useLocation();
  const seoTitle = title ? (appendBrand ? `${title} | ${business.brandName}` : title) : defaultSEO.title;
  const seoDescription = description || defaultSEO.description;
  const seoImage = image ? absoluteAssetUrl(image) : `${business.canonicalBaseUrl}/images/og-image.jpg`;

  const path = location.pathname.replace(/\/+$/, '') || '/';
  const canonicalUrl = business.canonicalBaseUrl + path;

  return (
    <Helmet>
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={(keywords ?? defaultSEO.keywords).join(', ')} />

      <meta property="og:site_name" content={business.name} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={article ? 'article' : 'website'} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />

      <link rel="canonical" href={canonicalUrl} />

      {schema && (Array.isArray(schema) ? schema : [schema]).map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s).replace(/</g, '\\u003c')}
        </script>
      ))}
    </Helmet>
  );
};
