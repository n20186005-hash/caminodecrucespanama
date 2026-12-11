import type { Locale } from '@/i18n/routing';
import { SITE } from '@/lib/site';
import places from './nearby-places.json';
import ratings from './nearby-ratings.json';

const localized = (es: string, en: string, zh: string) => ({ es, en, zh });

export const nearbyTitle = localized('Lugares para visitar cerca', 'Nearby attractions', '周边景点');

export const groups = {
  forest: localized('Bosques y cuenca del canal', 'Forests and the canal watershed', '雨林与运河流域'),
  canal: localized('Canal de Panamá', 'Panama Canal', '巴拿马运河'),
  city: localized('Ciudad de Panamá y Amador', 'Panama City and Amador', '巴拿马城与阿马多尔'),
  heritage: localized('Casco Antiguo', 'Casco Antiguo', '巴拿马历史城区'),
  caribbean: localized('Costa caribeña de Colón', 'Colón’s Caribbean coast', '科隆加勒比海岸'),
};

const tourism = 'https://www.tourismpanama.com/places-to-visit/panama-city/things-to-do/experiences-and-tours/';
const casco = 'https://www.tourismpanama.com/places-to-visit/panama-city/things-to-do/historical-sites/casco-antiguo/';

const acp = localized('Autoridad del Canal de Panamá', 'Panama Canal Authority', '巴拿马运河管理局');
const smithsonian = localized('Instituto Smithsonian de Investigaciones Tropicales', 'Smithsonian Tropical Research Institute', '史密森尼热带研究所');

export const sources: Record<string, { url: string; operator?: Record<Locale, string> }> = {
  mi: { url: 'https://reservasap.miambiente.gob.pa/', operator: localized('Ministerio de Ambiente', 'Ministry of Environment', '巴拿马环境部') },
  city: { url: 'https://summit.mupa.gob.pa/', operator: localized('Municipio de Panamá', 'Municipality of Panama', '巴拿马市政府') },
  metro: { url: 'https://parquemetropolitano.org/', operator: localized('Patronato del Parque Natural Metropolitano', 'Metropolitan Natural Park governing board', '大都会自然公园管理委员会') },
  acp: { url: 'https://pancanal.com/', operator: acp },
  miraflores: { url: 'https://visitcanaldepanama.com/es/sitios-de-interes/centro-de-visitantes-de-miraflores/', operator: acp },
  agua: { url: 'https://visitcanaldepanama.com/es/sitios-de-interes/centro-de-visitantes-de-agua-clara/', operator: acp },
  stri: { url: 'https://stri.si.edu/visit/barro-colorado/plan-your-visit', operator: smithsonian },
  culebra: { url: 'https://stri.si.edu/visit/punta-culebra', operator: smithsonian },
  bio: { url: 'https://biomuseo.org/', operator: localized('Biomuseo', 'Biomuseo', '巴拿马生物博物馆') },
  viejo: { url: 'https://www.panamaviejo.org/', operator: localized('Patronato Panamá Viejo', 'Patronato Panamá Viejo', '巴拿马古城遗址管理委员会') },
  casco: { url: casco },
  museocanal: { url: 'https://www.museodelcanal.com/', operator: localized('Patronato del Museo del Canal Interoceánico de Panamá', 'Panama Interoceanic Canal Museum board', '巴拿马跨洋运河博物馆理事会') },
  cultura: { url: 'https://micultura.gob.pa/', operator: localized('Ministerio de Cultura', 'Ministry of Culture', '巴拿马文化部') },
  mumo: { url: 'https://museodelamola.org/' },
  libertad: { url: 'https://museodelalibertad.org/' },
  unesco: { url: 'https://whc.unesco.org/en/list/135', operator: localized('Patronato de Portobelo y San Lorenzo', 'Portobelo and San Lorenzo governing board', '波托韦洛与圣洛伦索管理委员会') },
  porto: { url: 'https://sicultura.gob.pa/espacios-culturales/monumentos-sitios-declarados-patrimonio/conjunto-monumental-historico-de-portobelo' },
  soberania: { url: 'https://www.tourismpanama.com/outdoors-and-nature/nature-parks/national-parks/soberania-national-park/', operator: localized('Ministerio de Ambiente', 'Ministry of Environment', '巴拿马环境部') },
  chagres: { url: 'https://miambiente.gob.pa/comunicado-reanudan-visitas-al-parque-nacional/', operator: localized('Ministerio de Ambiente', 'Ministry of Environment', '巴拿马环境部') },
  ancon: { url: 'https://miambiente.gob.pa/miambiente-impulsa-plan-de-manejo-para-proteger-el-cerro-ancon/', operator: localized('Ministerio de Ambiente', 'Ministry of Environment', '巴拿马环境部') },
  amador: { url: 'https://www.gacetaoficial.gob.pa/storage/gacetas/2025/09/30376_C/GacetaNo_30376c_20250930.pdf#page=12', operator: localized('Unidad Administrativa de Bienes Revertidos (MEF)', 'Reverted Assets Administration Unit (MEF)', '巴拿马经济与财政部回归资产管理局') },
  market: { url: 'https://mupa.gob.pa/', operator: localized('Municipio de Panamá', 'Municipality of Panama', '巴拿马市政府') },
  archdiocese: { url: 'https://arquidiocesisdepanama.org/' },
  goethals: { url: 'https://visitcanaldepanama.com/es/sitios-de-interes/monumento-a-goethals/', operator: acp },
  tour: { url: tourism },
};

export const nearbyPlaces = places;
export type NearbyPlace = (typeof nearbyPlaces)[number];

export function nearbySource(place: NearbyPlace) {
  return sources[place.source] ?? sources.tour;
}

export const placeRatings: Record<string, { id: string; rating: number; count: number }> = ratings;

export function placeMap(place: NearbyPlace) {
  const listing = placeRatings[place.slug];
  const placeId = listing ? `&query_place_id=${encodeURIComponent(listing.id)}` : '';
  return 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(`${place.name.es}, ${place.address}, Panamá`) + placeId;
}

export function routeAlternates(path: string) {
  return {
    es: `${SITE.url}/es${path.replace(/\/$/, '')}`,
    en: `${SITE.url}/en${path.replace(/\/$/, '')}`,
    zh: `${SITE.url}/zh${path.replace(/\/$/, '')}`,
    'x-default': `${SITE.url}/es${path.replace(/\/$/, '')}`,
  };
}

export const nearbyLabels = {
  map: localized('Ver en Google Maps', 'Open in Google Maps', '在 Google 地图中打开'),
  reviews: localized('Opiniones de visitantes', 'Visitor reviews', '游客评价'),
  ratingSource: localized('Google Maps · 11 de diciembre de 2026', 'Google Maps · December 11, 2026', 'Google 地图 · 2026 年 12 月 11 日'),
  reviewCount: localized('reseñas', 'reviews', '条评价'),
  readReviews: localized('Consultar puntuación y reseñas en Google Maps', 'See the rating and reviews on Google Maps', '在 Google 地图查看评分和评价'),
  information: localized('Información básica', 'Basic information', '基础信息'),
  address: localized('Ubicación', 'Location', '位置'),
  operator: localized('Entidad gestora', 'Managing organization', '管理主体'),
  visit: localized('Cómo llegar y planificar la visita', 'Getting there and planning a visit', '交通与游览建议'),
  source: localized('Información de visita y referencia', 'Visitor information and reference', '游览信息与资料来源'),
  highlight: localized('Qué ver', 'What to see', '游览看点'),
  hours: localized('Horario', 'Opening hours', '开放时间'),
  admission: localized('Entrada', 'Admission', '门票'),
  photo: localized('Fuente de la foto', 'Photo source', '照片来源'),
  faq: localized('Preguntas frecuentes', 'Frequently asked questions', '常见问题'),
  questions: {
    location: localized('¿Dónde está?', 'Where is it?', '景点在哪里？'),
    access: localized('¿Cómo organizo la llegada?', 'How should I plan my arrival?', '怎样安排抵达路线？'),
    see: localized('¿Qué puedo ver allí?', 'What can I see there?', '到那里可以看什么？'),
    reviews: localized('¿Dónde están las reseñas recientes?', 'Where can I find recent reviews?', '在哪里看近期游客评价？'),
    combine: localized('¿Qué más puedo visitar en la zona?', 'What else can I visit nearby?', '附近还有哪些地方可以一起游览？'),
  },
};

export const visitDetails: Record<string, { hours?: Record<Locale, string>; admission?: Record<Locale, string> }> = {
  summit: {
    hours: localized('Martes a domingo, 08:00–16:00. Último ingreso a las 15:30. Lunes cerrado.', 'Tuesday to Sunday, 08:00–16:00. Last entry at 15:30. Closed Monday.', '周二至周日 08:00–16:00，15:30 停止入场。周一闭园。'),
  },
  chagres: {
    hours: localized('Horario habitual: 08:00–16:00. Revisa los avisos de MiAmbiente antes de salir.', 'Usual hours: 08:00–16:00. Check Ministry of Environment notices before leaving.', '通常开放时间为 08:00–16:00，出发前查看环境部公告。'),
    admission: localized('Registro en la sede administrativa y pago en el portal de MiAmbiente.', 'Register at the administrative office and pay on the Ministry of Environment portal.', '在管理办公室登记，并通过巴拿马环境部平台缴费。'),
  },
  miraflores: {
    admission: localized('No residentes: B/.17,22 adultos, B/.7,22 de 6 a 12 años. Menores de 6 años gratis.', 'Nonresidents: B/.17.22 for adults and B/.7.22 for ages 6–12. Children under 6 enter free.', '非居民成人 17.22 巴波亚，6–12 岁儿童 7.22 巴波亚，未满 6 岁免费。'),
  },
  'agua-clara': {
    hours: localized('Todos los días, 08:00–17:00. La taquilla cierra a las 15:30.', 'Daily, 08:00–17:00. The ticket desk closes at 15:30.', '每日 08:00–17:00，售票处 15:30 关闭。'),
    admission: localized('No residentes: B/.10 adultos, B/.5 de 6 a 12 años. Menores de 6 años gratis.', 'Nonresidents: B/.10 for adults and B/.5 for ages 6–12. Children under 6 enter free.', '非居民成人 10 巴波亚，6–12 岁儿童 5 巴波亚，未满 6 岁免费。'),
  },
  'barro-colorado': {
    admission: localized('Visita con reserva previa a través del Smithsonian.', 'Advance reservation through the Smithsonian.', '须通过史密森尼热带研究所提前预约。'),
  },
};
