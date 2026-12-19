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

function to24h(timeStr: string): string {
  const [time, period] = timeStr.split(' ');
  let [hours, minutes] = time.split(':').map(Number);
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export const generateRestaurantSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": business.name,
    "description": business.description,
    "image": [
      `${business.canonicalBaseUrl}/images/og-image.jpg`
    ],
    "logo": `${business.canonicalBaseUrl}/images/logo/logoecpho.png`,
    "@id": business.canonicalBaseUrl,
    "url": business.canonicalBaseUrl,
    "telephone": business.contact.phone,
    "email": business.contact.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": business.location.address,
      "addressLocality": business.location.city,
      "addressRegion": business.location.state,
      "postalCode": business.location.zip,
      "addressCountry": business.location.country
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": business.location.latitude,
      "longitude": business.location.longitude
    },
    "servesCuisine": business.cuisine,
    "priceRange": "$$",
    "currenciesAccepted": "USD",
    "paymentAccepted": "Cash, Credit Card",
    "openingHoursSpecification": business.hours
      .filter(h => h.open !== 'Closed')
      .map(h => ({
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": h.day,
        "opens":  to24h(h.open),
        "closes": to24h(h.close),
      })),
    "hasMenu": `${business.canonicalBaseUrl}/menu`,
    "acceptsReservations": false,
    "hasMap": business.social.google,
    "sameAs": [
      business.social.facebook,
      business.social.google
    ],
    "potentialAction": {
      "@type": "OrderAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": business.social.doorDash,
        "inLanguage": "en-US",
        "actionPlatform": [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/IOSPlatform",
          "http://schema.org/AndroidPlatform"
        ]
      },
      "deliveryMethod": ["http://schema.org/DeliveryModeDirectService"],
      "priceSpecification": {
        "@type": "DeliveryChargeSpecification",
        "appliesToDeliveryMethod": "http://schema.org/DeliveryModeDirectService",
        "priceCurrency": "USD"
      }
    }
  };
};

export const generateFAQSchema = () => {
  const openDays   = business.hours.filter(h => h.open !== 'Closed');
  const closedDays = business.hours.filter(h => h.open === 'Closed').map(h => h.day).join(', ');
  const firstOpen  = openDays[0]?.day ?? 'Tuesday';
  const lastOpen   = openDays[openDays.length - 1]?.day ?? 'Sunday';
  const hoursStr   = openDays[0] ? `${openDays[0].open} – ${openDays[0].close}` : '';

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `Is ${business.brandName} open on Mondays?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `No. We are closed on ${closedDays}. Visit us ${firstOpen} through ${lastOpen}, ${hoursStr}.`,
        },
      },
      {
        "@type": "Question",
        "name": `Does ${business.brandName} take reservations?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `${business.brandName} does not take reservations. We welcome walk-ins — come as you are!`,
        },
      },
      {
        "@type": "Question",
        "name": `Does ${business.brandName} offer delivery?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Yes. Order delivery from ${business.brandName} through DoorDash.`,
        },
      },
      {
        "@type": "Question",
        "name": `Where is ${business.brandName} located?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `${business.name} is located at ${business.location.address}, ${business.location.city}, ${business.location.state} ${business.location.zip}. Call us at ${business.contact.displayPhone}.`,
        },
      },
      {
        "@type": "Question",
        "name": `What Vietnamese dishes does ${business.brandName} serve?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `${business.name} serves authentic Vietnamese cuisine including Phở (noodle soup), Bánh Mì, Bún Bò Huế, Vermicelli bowls, Rice Plates, Fried Rice, and House Specials — all made with fresh ingredients and traditional family recipes.`,
        },
      },
      {
        "@type": "Question",
        "name": `How can I contact ${business.brandName}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `You can reach ${business.brandName} by phone at ${business.contact.displayPhone} or by email at ${business.contact.email}. We are located at ${business.location.address}, ${business.location.city}, NC.`,
        },
      },
    ],
  };
};

export const generateBreadcrumbSchema = (items: { name: string; item: string }[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `${business.canonicalBaseUrl}${item.item}`
    }))
  };
};
