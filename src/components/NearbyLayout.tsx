import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/routing';
import { nearbyParkName, nearbyTitle } from '@/lib/nearby';
import Footer from './Footer';

const languages = { es: 'Español', en: 'English', zh: '中文' };

export default function NearbyLayout({ locale, path, detail, children }: {
  locale: Locale;
  path: string;
  detail?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <main className="section-padding">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="flex flex-wrap justify-between gap-3 text-sm" style={{ color: 'var(--accent)' }}>
            <nav className="flex flex-wrap gap-2">
              <a href={`/${locale}/`}>{nearbyParkName[locale]}</a>
              {detail && <><span aria-hidden="true">/</span><a href={`/${locale}/nearby/`}>{nearbyTitle[locale]}</a></>}
            </nav>
            <div className="flex gap-3">
              {(Object.keys(languages) as Locale[]).map((language) => (
                <a key={language} href={`/${language}${path}`} hrefLang={language}
                  lang={language} aria-current={language === locale ? 'page' : undefined}
                  className={language === locale ? 'font-semibold underline' : 'hover:underline'}>
                  {languages[language]}
                </a>
              ))}
            </div>
          </div>
          {children}
        </div>
      </main>
      <Footer parkName={nearbyParkName[locale]} />
    </>
  );
}
