import { business } from '../data/business';
import { menuCategories, menuItems } from '../data/menu';
import { slugify } from './format';

export function generateMenuSchema() {
  const url = `${business.canonicalBaseUrl}/menu`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    '@id': url,
    url,
    name: `${business.brandName} Menu`,
    hasMenuSection: menuCategories.map(category => ({
      '@type': 'MenuSection',
      name: category,
      url: `${url}#${slugify(category)}`,
      hasMenuItem: menuItems.filter(item => item.category === category).map(item => ({
        '@type': 'MenuItem',
        name: item.name,
        alternateName: item.vietnameseName,
        offers: (item.variations ?? [item]).map(option => ({
          '@type': 'Offer',
          name: option.name,
          price: option.price,
          priceCurrency: 'USD',
        })),
      })),
    })),
  };
}
