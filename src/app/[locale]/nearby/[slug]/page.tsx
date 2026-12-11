import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import NearbyLayout from '@/components/NearbyLayout';
import { routing, type Locale } from '@/i18n/routing';
import { groups, nearbyAddress, nearbyLabels, nearbyParkName, nearbyPlaces, nearbySource, nearbyTitle, placeMap, placeRatings, routeAlternates, visitDetails } from '@/lib/nearby';
import { SITE } from '@/lib/site';
import photos from '@/lib/nearby-photos.json';
import guides from '@/lib/nearby-guides.json';
import background from '@/lib/nearby-guide-background.json';
import observations from '@/lib/nearby-observations.json';
import { planFor, planningLabels } from '@/lib/nearby-planning';

type Photo = { file: string; source: string; width: number; height: number; historical?: boolean };
type LocalizedText = Record<Locale, string>;

const enhancedGuides: Record<string, {
  history: LocalizedText;
  route: LocalizedText[];
  photoSpot: LocalizedText;
  faq: { question: LocalizedText; answer: LocalizedText };
  photo?: Photo;
}> = guides;

const observationNotes: Record<string, LocalizedText> = observations;

const context: Record<string, { history: LocalizedText; photoSpot: LocalizedText; route: LocalizedText }> = background;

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
  const address = nearbyAddress(place, locale);
  const guide = enhancedGuides[slug];
  const planning = planFor(slug);
  const history = (guide ?? context[slug]).history[locale];
  const photoSpot = (guide ?? context[slug]).photoSpot[locale];
  const steps = guide ? guide.route.map((step) => step[locale]) : [place.access[locale], context[slug].route[locale]];
  const map = placeMap(place);
  const rating = placeRatings[slug];
  const source = nearbySource(place);
  const operator = source.operator?.[locale];
  const photo = images[slug];
  const details = visitDetails[slug];
  const accessSource = details?.source ?? source.url;
  const previousPeers = nearbyPlaces.filter((entry) => entry.group === place.group && entry.slug !== slug).slice(0, 3);
  const peerSlugs = [...new Set([...planning.related.slice(0, 5), ...previousPeers.map((entry) => entry.slug)])];
  const peers = peerSlugs.map((candidate) => nearbyPlaces.find((entry) => entry.slug === candidate)!);
  const group = groups[place.group as keyof typeof groups][locale];
  const labels = nearbyLabels;
  const headings = planningLabels;
  const hours = (details?.hours ?? planning.hours)[locale];
  const admission = (details?.admission ?? planning.admission)[locale];
  const score = rating && `${rating.rating.toLocaleString(locale, { minimumFractionDigits: 1 })} / 5`;
  const count = rating && `${rating.count.toLocaleString(locale)} ${labels.reviewCount[locale]}`;
  const link = 'font-medium underline underline-offset-4 text-[var(--accent)]';
  const url = routeAlternates(detailPath(slug))[locale];
  const questions = [
    [labels.questions.location[locale], address, mapLabel(locale, name), map],
    [labels.questions.access[locale], place.access[locale]],
    [labels.questions.see[locale], place.description[locale]],
    [labels.questions.reviews[locale], '', labels.readReviews[locale], map],
    [labels.questions.combine[locale], peers.map((peer) => peer.name[locale]).join(' · '), nearbyTitle[locale], `/${locale}/nearby/`],
    ...(guide ? [[guide.faq.question[locale], guide.faq.answer[locale]]] : []),
    ...(operator ? [[labels.managementQuestion[locale], operator, labels.source[locale], source.url]] : []),
    [headings.bestTime[locale], hours],
    [headings.booking[locale], admission, labels.source[locale], accessSource],
    [headings.equipment[locale], planning.essentials[locale]],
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
        address: address,
        hasMap: map,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: nearbyParkName[locale], item: `${SITE.url}/${locale}/` },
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
        <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>{planning.type[locale]}</p>
        {rating && <p><a className={link} href="#reviews">{score} · {count}</a></p>}
        <p>{hours}</p>
        <a className={link} href={map}>{mapLabel(locale, name)}</a>
      </header>

      {photo && <PlacePhoto photo={photo} name={name} credit={labels.photo[locale]} />}

      <GuideSection heading={headings.introduction[locale]}><p>{place.description[locale]}</p></GuideSection>
      <GuideSection heading={headings.advice[locale]}><p>{planning.advice[locale]}</p></GuideSection>
      <GuideSection heading={labels.highlight[locale]}><p>{place.highlight[locale]}</p></GuideSection>

      <section className="space-y-3 rounded-xl border p-5 sm:p-6"
        style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
        <h2 className="font-display text-xl font-semibold">
          {labels.about[locale]}{locale === 'zh' ? '' : ' '}{name}
        </h2>
        {operator && (
          <>
            <h3 className="text-sm font-semibold">{labels.management[locale]}</h3>
            <p>{labels.operator[locale]} · <a className={link} href={source.url}>{operator}</a></p>
          </>
        )}
        <p>{history}</p>
      </section>

      <GuideSection heading={labels.information[locale]}>
        <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-xl border p-4"
          style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
          <dt className="font-medium">{headings.type[locale]}</dt><dd>{planning.type[locale]}</dd>
          <dt className="font-medium">{labels.address[locale]}</dt><dd>{address}</dd>
          {operator && <><dt className="font-medium">{labels.operator[locale]}</dt><dd><a className={link} href={source.url}>{operator}</a></dd></>}
          <dt className="font-medium">{labels.hours[locale]}</dt><dd>{hours}</dd>
          <dt className="font-medium">{labels.admission[locale]}</dt><dd>{admission}</dd>
          {rating && <><dt className="font-medium">{labels.reviews[locale]}</dt><dd><a className={link} href="#reviews">{score} · {count}</a></dd></>}
        </dl>
      </GuideSection>

      <GuideSection heading={labels.hours[locale]}><p>{hours}</p><a className={link} href={accessSource}>{labels.source[locale]}</a></GuideSection>
      <GuideSection heading={labels.admission[locale]}>
        <p>{admission}</p><a className={link} href={accessSource}>{labels.source[locale]}</a>
      </GuideSection>

      <GuideSection heading={headings.transport[locale]}>
        <p>{place.access[locale]}</p>
        <a className={link} href={source.url}>{labels.source[locale]}</a>
      </GuideSection>

      <GuideSection heading={headings.discovery[locale]}>
        <p>{observationNotes[slug][locale]}</p>
      </GuideSection>

      <GuideSection heading={labels.route[locale]}>
        <ol className="list-decimal space-y-2 pl-6">
          {steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </GuideSection>

      <GuideSection heading={headings.essentials[locale]}><p>{planning.essentials[locale]}</p></GuideSection>

      <GuideSection heading={labels.viewpoints[locale]}>
        <p>{photoSpot}</p>
        {guide?.photo && (
          <>
            <h3 className="font-semibold">{labels.gallery[locale]}</h3>
            <PlacePhoto photo={guide.photo} name={name} credit={guide.photo.historical ? labels.archivePhoto[locale] : labels.photo[locale]} />
          </>
        )}
      </GuideSection>

      <GuideSection heading={headings.stay[locale]}><p>{planning.stay[locale]}</p></GuideSection>

      <GuideSection heading={labels.faq[locale]}>
        {questions.map(([question, answer, label, href]) => (
          <details key={question} className="rounded-xl border p-4" style={{ borderColor: 'var(--border-color)' }}>
            <summary className="cursor-pointer font-medium">{question}</summary>
            <p className="mt-2">{answer}{href && <> <a className={link} href={href}>{label}</a></>}</p>
          </details>
        ))}
      </GuideSection>

      <GuideSection heading={labels.reviews[locale]} id="reviews">
        {rating && (
          <p>
            <strong>{score}</strong>{' · '}{count}
            <span className="block text-sm" style={{ color: 'var(--text-muted)' }}>
              <a className={link} href={rating.url ?? map}>{labels.ratingSource[rating.source ?? 'google'][locale]}</a>
              {' · '}{labels.ratingChecked[locale]}
            </span>
          </p>
        )}
        <a className={link} href={map}>{labels.readReviews[locale]}</a>
      </GuideSection>

      <GuideSection heading={headings.works[locale]}>
        <p>{address}</p>
        <a className={link} href={map}>{mapLabel(locale, name)}</a>
      </GuideSection>

      <GuideSection heading={headings.more[locale]}>
        <ul className="flex flex-wrap gap-4">
          {peers.map((peer) => <li key={peer.slug}><a className={link} href={`/${locale}${detailPath(peer.slug)}`}>{peer.name[locale]}</a></li>)}
        </ul>
        <a className={link} href={`/${locale}/nearby/`}>{nearbyTitle[locale]}</a>
      </GuideSection>
    </NearbyLayout>
  );
}

function GuideSection({ heading, id, children }: { heading: string; id?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3" id={id}>
      <h2 className="font-display text-xl font-semibold">{heading}</h2>
      {children}
    </section>
  );
}
