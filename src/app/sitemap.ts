import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { nearbyPlaces, routeAlternates } from '@/lib/nearby';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '/', '/privacy-policy/', '/terms-of-service/', '/cookie-settings/',
    '/senderos/', '/comoLlegar/', '/entradas/', '/nearby/',
    ...nearbyPlaces.map(({ slug }) => `/nearby/${slug}/`),
  ];

  return routes.flatMap((path) => {
    const languages = routeAlternates(path);
    return routing.locales.map((locale) => ({
      url: languages[locale],
      alternates: { languages },
    }));
  });
}
