import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import NearbyLayout from '@/components/NearbyLayout';
import { groups, nearbyPlaces, nearbyTitle, routeAlternates } from '@/lib/nearby';

const path = '/nearby/';
const intro = {
  es: 'Elige una excursión desde Camino de Cruces: visita las esclusas, recorre el bosque de la cuenca o descubre el patrimonio de Panamá y Colón.',
  en: 'Choose a trip from Camino de Cruces: visit the locks, explore the watershed forest, or discover the heritage of Panama City and Colón.',
  zh: '从克鲁塞斯古道出发，可去看运河船闸、走进流域雨林，也可探访巴拿马城和科隆的历史遗迹。',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const languages = routeAlternates(path);
  return {
    title: nearbyTitle[locale],
    description: intro[locale],
    alternates: { canonical: languages[locale], languages },
  };
}

export default async function NearbyIndex({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <NearbyLayout locale={locale} path={path}>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold">{nearbyTitle[locale]}</h1>
      <p style={{ color: 'var(--text-secondary)' }}>{intro[locale]}</p>
      {Object.entries(groups).map(([key, group]) => (
        <section key={key} className="space-y-3">
          <h2 className="font-display text-xl font-semibold">{group[locale]}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {nearbyPlaces.filter((place) => place.group === key).map((place) => (
              <li key={place.slug} className="rounded-xl border p-4" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
                <a className="font-semibold hover:underline" style={{ color: 'var(--accent)' }} href={`/${locale}/nearby/${place.slug}/`}>
                  {place.name[locale]}
                </a>
                <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>{place.description[locale]}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </NearbyLayout>
  );
}
