import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import NearbyLayout from '@/components/NearbyLayout';
import { routing, type Locale } from '@/i18n/routing';
import { groups, nearbyLabels, nearbyPlaces, nearbySource, nearbyTitle, placeMap, placeRatings, routeAlternates, visitDetails } from '@/lib/nearby';
import { SITE } from '@/lib/site';
import photos from '@/lib/nearby-photos.json';
import guides from '@/lib/nearby-guides.json';

type Photo = { file: string; source: string; width: number; height: number; historical?: boolean };
type LocalizedText = Record<Locale, string>;

const enhancedGuides: Record<string, {
  history: LocalizedText;
  route: LocalizedText[];
  photoSpot: LocalizedText;
  faq: { question: LocalizedText; answer: LocalizedText };
  photo?: Photo;
}> = guides;

const mapLabel = (locale: Locale, name: string) =>
  `${nearbyLabels.mapFor[locale]}${locale === 'zh' ? '' : ' '}${name}`;

function PlacePhoto({ photo, name, credit }: { photo: Photo; name: string; credit: string }) {
  return (
    <figure>
      {/* Static export serves the resized photograph directly. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo.file} alt={name} width={photo.width} height={photo.height} className="w-full max-h-[32rem] object-contain rounded-xl" />
      <figcaption className="pt-2 text-sm">
        <a className="font-medium underline underline-offset-4 text-[var(--accent)]" href={photo.source}>{credit}</a>
      </figcaption>
    </figure>
  );
}

const images: Record<string, Photo> = photos;
const detailPath = (slug: string) => `/nearby/${slug}/`;
type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => nearbyPlaces.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = nearbyPlaces.find((entry) => entry.slug === slug);
  if (!place) notFound();
  const languages = routeAlternates(detailPath(slug));
  const title = place.name[locale];
  const description = place.description[locale];
  const photo = images[slug];
  return {
    title,
    description,
    alternates: { canonical: languages[locale], languages },
    openGraph: { title, description, url: languages[locale], images: photo ? [photo.file] : [] },
    twitter: { title, description, images: photo ? [photo.file] : [] },
  };
}

export default async function NearbyDetail({ params }: Props) {
  const { locale, slug } = await params;
  const place = nearbyPlaces.find((entry) => entry.slug === slug);
  if (!place) notFound();
  setRequestLocale(locale);

  const name = place.name[locale];
  const guide = enhancedGuides[slug];
  const map = placeMap(place);
  const rating = placeRatings[slug];
  const source = nearbySource(place);
  const operator = source.operator?.[locale];
  const photo = images[slug];
  const details = visitDetails[slug];
  const peers = nearbyPlaces.filter((entry) => entry.group === place.group && entry.slug !== slug).slice(0, 3);
  const group = groups[place.group as keyof typeof groups][locale];
  const labels = nearbyLabels;
  const link = 'font-medium underline underline-offset-4 text-[var(--accent)]';
  const url = routeAlternates(detailPath(slug))[locale];
  const questions = [
    [labels.questions.location[locale], place.address, guide ? mapLabel(locale, name) : labels.map[locale], map],
    [labels.questions.access[locale], place.access[locale]],
    [labels.questions.see[locale], place.description[locale]],
    [labels.questions.reviews[locale], '', labels.readReviews[locale], map],
    [labels.questions.combine[locale], peers.map((peer) => peer.name[locale]).join(' · '), nearbyTitle[locale], `/${locale}/nearby/`],
    ...(guide ? [[guide.faq.question[locale], guide.faq.answer[locale]]] : []),
    ...(guide && operator ? [[labels.managementQuestion[locale], operator, labels.source[locale], source.url]] : []),
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristAttraction',
        '@id': `${SITE.url}/es${detailPath(slug)}#place`,
        url,
        name,
        alternateName: place.name.es,
        description: place.description[locale],
        image: guide?.photo && photo
          ? [new URL(photo.file, SITE.url).href, new URL(guide.photo.file, SITE.url).href]
          : photo && new URL(photo.file, SITE.url).href,
        address: place.address,
        hasMap: map,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE.fullName, item: `${SITE.url}/${locale}/` },
          { '@type': 'ListItem', position: 2, name: nearbyTitle[locale], item: routeAlternates('/nearby/')[locale] },
          { '@type': 'ListItem', position: 3, name, item: url },
        ],
      },
    ],
  };

  return (
    <NearbyLayout locale={locale} path={detailPath(slug)} detail>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <header className="space-y-3">
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{group}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold">{name}</h1>
        <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>{place.description[locale]}</p>
        {guide && details?.hours && <p>{details.hours[locale]}</p>}
        <a className={link} href={map}>{guide ? mapLabel(locale, name) : labels.map[locale]}</a>
      </header>

      {guide && photo && <PlacePhoto photo={photo} name={name} credit={labels.photo[locale]} />}

      {guide && (
        <section className="space-y-3 rounded-xl border p-5 sm:p-6"
          style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
          <h2 className="font-display text-xl font-semibold">
            {labels.about[locale]}{locale === 'zh' ? '' : ' '}{name}
          </h2>
          <h3 className="text-sm font-semibold">{labels.management[locale]}</h3>
          {operator && <p>{labels.operator[locale]} · <a className={link} href={source.url}>{operator}</a></p>}
          <p>{guide.history[locale]}</p>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold">{labels.information[locale]}</h2>
        <dl className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-2 rounded-xl border p-4" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
          <dt className="font-medium">{labels.address[locale]}</dt>
          <dd>{place.address}</dd>
          {operator && <><dt className="font-medium">{labels.operator[locale]}</dt><dd><a className={link} href={source.url}>{operator}</a></dd></>}
          {details?.hours && <><dt className="font-medium">{labels.hours[locale]}</dt><dd>{details.hours[locale]}</dd></>}
          {details?.admission && <><dt className="font-medium">{labels.admission[locale]}</dt><dd>{details.admission[locale]}</dd></>}
        </dl>
      </section>

      {!guide && photo && <PlacePhoto photo={photo} name={name} credit={labels.photo[locale]} />}

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold">{labels.highlight[locale]}</h2>
        <p>{place.highlight[locale]}</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold">{labels.visit[locale]}</h2>
        <p>{place.access[locale]}</p>
        <a className={link} href={source.url}>{labels.source[locale]}</a>
      </section>

      {guide && (
        <>
          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold">{labels.route[locale]}</h2>
            <ol className="list-decimal space-y-2 pl-6">
              {guide.route.map((step) => <li key={step[locale]}>{step[locale]}</li>)}
            </ol>
          </section>
          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold">{labels.viewpoints[locale]}</h2>
            <p>{guide.photoSpot[locale]}</p>
            {guide.photo && (
              <>
                <h3 className="font-semibold">{labels.gallery[locale]}</h3>
                <PlacePhoto photo={guide.photo} name={name} credit={guide.photo.historical ? labels.archivePhoto[locale] : labels.photo[locale]} />
              </>
            )}
          </section>
        </>
      )}

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold">{labels.reviews[locale]}</h2>
        {rating && (
          <p>
            <strong>{rating.rating.toLocaleString(locale, { minimumFractionDigits: 1 })} / 5</strong>
            {' · '}{rating.count.toLocaleString(locale)} {labels.reviewCount[locale]}
            <span className="block text-sm" style={{ color: 'var(--text-muted)' }}>
              <a className={link} href={rating.url ?? map}>{labels.ratingSource[rating.source ?? 'google'][locale]}</a>
              {' · '}{labels.ratingChecked[locale]}
            </span>
          </p>
        )}
        <a className={link} href={map}>{labels.readReviews[locale]}</a>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold">{labels.faq[locale]}</h2>
        {questions.map(([question, answer, text, href]) => (
          <details key={question} className="rounded-xl border p-4" style={{ borderColor: 'var(--border-color)' }}>
            <summary className="cursor-pointer font-medium">{question}</summary>
            <p className="mt-2">{answer}{href && <> <a className={link} href={href}>{text}</a></>}</p>
          </details>
        ))}
      </section>

      {guide && (
        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold">{labels.mapFor[locale]}{locale === 'zh' ? '' : ' '}{name}</h2>
          <p>{place.address}</p>
          <a className={link} href={map}>{labels.map[locale]}</a>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold">{nearbyTitle[locale]}</h2>
        <ul className="flex flex-wrap gap-4">
          {peers.map((peer) => <li key={peer.slug}><a className={link} href={`/${locale}${detailPath(peer.slug)}`}>{peer.name[locale]}</a></li>)}
        </ul>
      </section>
    </NearbyLayout>
  );
}
