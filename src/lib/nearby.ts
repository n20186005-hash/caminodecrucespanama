import type { Locale } from '@/i18n/routing';
import { SITE } from '@/lib/site';
import places from './nearby-places.json';
import addresses from './nearby-addresses.json';
import ratings from './nearby-ratings.json';

const localized = (es: string, en: string, zh: string) => ({ es, en, zh });

export const nearbyParkName = localized(SITE.fullName, 'Camino de Cruces National Park', '克鲁塞斯古道国家公园');

export const nearbyTitle = localized('Lugares para visitar cerca', 'Nearby attractions', '周边景点');

export const groups = {
  forest: localized('Bosques y cuenca del canal', 'Forests and the canal watershed', '雨林与运河流域'),
  canal: localized('Canal de Panamá', 'Panama Canal', '巴拿马运河'),
  city: localized('Ciudad de Panamá y litoral pacífico', 'Panama City and the Pacific coast', '巴拿马城与太平洋海岸'),
  heritage: localized('Patrimonio de Ciudad de Panamá', 'Panama City heritage', '巴拿马城历史遗产'),
  caribbean: localized('Costa caribeña de Colón', 'Colón’s Caribbean coast', '科隆加勒比海岸'),
};

const tourism = 'https://www.tourismpanama.com/places-to-visit/panama-city/things-to-do/experiences-and-tours/';
const casco = 'https://www.tourismpanama.com/places-to-visit/panama-city/things-to-do/historical-sites/casco-antiguo/';

const acp = localized('Autoridad del Canal de Panamá', 'Panama Canal Authority', '巴拿马运河管理局');
const environment = localized('Ministerio de Ambiente', 'Ministry of Environment', '巴拿马环境部');
const culture = localized('Ministerio de Cultura', 'Ministry of Culture', '巴拿马文化部');
const municipality = localized('Municipio de Panamá', 'Municipality of Panama', '巴拿马市政府');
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
  viejo: { url: 'https://www.patronatopanamaviejo.org/visitanos/', operator: localized('Patronato Panamá Viejo', 'Patronato Panamá Viejo', '巴拿马古城遗址管理委员会') },
  casco: { url: casco },
  museocanal: { url: 'https://museodelcanal.com/compra-boletos/', operator: localized('Patronato del Museo del Canal Interoceánico de Panamá', 'Panama Interoceanic Canal Museum board', '巴拿马跨洋运河博物馆理事会') },
  cultura: { url: 'https://micultura.gob.pa/', operator: localized('Ministerio de Cultura', 'Ministry of Culture', '巴拿马文化部') },
  mumo: { url: 'https://museodelamola.org/', operator: localized('Fundación Alberto Motta', 'Alberto Motta Foundation', '阿尔韦托·莫塔基金会') },
  libertad: { url: 'https://museodelalibertad.org/visita/', operator: localized('Fundación Democracia y Libertad', 'Democracy and Freedom Foundation', '民主与自由基金会') },
  unesco: { url: 'https://whc.unesco.org/en/list/135', operator: localized('Patronato de Portobelo y San Lorenzo', 'Portobelo and San Lorenzo governing board', '波托韦洛与圣洛伦索管理委员会') },
  porto: { url: 'https://sicultura.gob.pa/espacios-culturales/monumentos-sitios-declarados-patrimonio/conjunto-monumental-historico-de-portobelo' },
  soberania: { url: 'https://www.tourismpanama.com/outdoors-and-nature/nature-parks/national-parks/soberania-national-park/', operator: localized('Ministerio de Ambiente', 'Ministry of Environment', '巴拿马环境部') },
  chagres: { url: 'https://miambiente.gob.pa/comunicado-reanudan-visitas-al-parque-nacional/', operator: localized('Ministerio de Ambiente', 'Ministry of Environment', '巴拿马环境部') },
  ancon: { url: 'https://miambiente.gob.pa/miambiente-impulsa-plan-de-manejo-para-proteger-el-cerro-ancon/', operator: localized('Ministerio de Ambiente', 'Ministry of Environment', '巴拿马环境部') },
  amador: { url: 'https://www.gacetaoficial.gob.pa/storage/gacetas/2025/09/30376_C/GacetaNo_30376c_20250930.pdf#page=12', operator: localized('Unidad Administrativa de Bienes Revertidos (MEF)', 'Reverted Assets Administration Unit (MEF)', '巴拿马经济与财政部回归资产管理局') },
  market: { url: 'https://mupa.gob.pa/', operator: localized('Municipio de Panamá', 'Municipality of Panama', '巴拿马市政府') },
  archdiocese: { url: 'https://arquidiocesisdepanama.org/' },
  goethals: { url: 'https://visitcanaldepanama.com/es/sitios-de-interes/monumento-a-goethals/', operator: acp },
  avifauna: { url: 'https://www.pipelineroad.org/en/avifauna', operator: localized('Fundación Avifauna Eugene Eisenmann', 'Eugene Eisenmann Avifauna Foundation', '尤金·艾森曼鸟类基金会') },
  interactive: { url: 'https://visitcanaldepanama.com/es/sitios-de-interes/centro-de-interactivo-del-canal-de-panama/', operator: acp },
  admin: { url: 'https://visitcanaldepanama.com/es/sitios-de-interes/edificio-de-la-administracion-del-canal-de-panama/', operator: acp },
  charco: { url: 'https://www.miambiente.gob.pa/el-sendero-el-charco-espera-por-los-visitantes/', operator: localized('Ministerio de Ambiente y ECOCROCS PANAMÁ', 'Ministry of Environment and ECOCROCS PANAMÁ', '巴拿马环境部与 ECOCROCS PANAMÁ 社区组织') },
  trails: { url: 'https://www.tourismpanama.com/outdoors-and-nature/nature-parks/national-parks/soberania-national-park/', operator: environment },
  achiote: { url: 'https://miambiente.gob.pa/mejoras-al-parque-nacional-san-lorenzo-impulsaran-el-turismo-ecologico-y-brindaran-mejores-experiencias-al-visitante/', operator: localized('Ministerio de Ambiente (tramo del área protegida)', 'Ministry of Environment (protected-area section)', '巴拿马环境部（保护区路段）') },
  galeta: { url: 'https://stri.si.edu/es/visitenos/punta-galeta/planifique-su-visita', operator: smithsonian },
  campana: { url: 'https://miambiente.gob.pa/mejoras-al-parque-nacional-san-lorenzo-impulsaran-el-turismo-ecologico-y-brindaran-mejores-experiencias-al-visitante/', operator: environment },
  pedromiguel: { url: 'https://pancanal.com/en/history-of-the-panama-canal/', operator: acp },
  culebracut: { url: 'https://pancanal.com/en/culebra-cut/', operator: acp },
  gatunview: { url: 'https://visitcanaldepanama.com/es/sitios-de-interes/centro-de-visitantes-de-agua-clara/', operator: acp },
  alajuela: { url: 'https://pancanal.com/cuenca-hidrografica/', operator: acp },
  sanlorenzo: { url: 'https://www.miambiente.gob.pa/wp-content/uploads/2024/02/SAN-LORENZO-DOCUMENTO-DE-LA-SOLICITUD-DE-CONCESION-SENDEROS-EN-EL-BPPPSL-vFINAL-ajustado-04022024b.pdf', operator: localized('Ministerio de Ambiente (sector del área protegida)', 'Ministry of Environment (protected-area sector)', '巴拿马环境部（保护区范围）') },
  fortdavis: { url: 'https://s3-legispan.asamblea.gob.pa/legispan/GACETAS/2020/2025/30388_2025.pdf#page=12', operator: localized('Unidad Administrativa de Bienes Revertidos (Zona Franca Davis)', 'Reverted Assets Administration Unit (Davis Free Trade Zone)', '回归资产管理局（戴维斯自由贸易区）') },
  rail: { url: 'https://www.panarail.com/en/passenger/passenger-stations.html', operator: localized('Panama Canal Railway Company', 'Panama Canal Railway Company', '巴拿马运河铁路公司') },
  taboga: { url: 'https://www.tourismpanama.com/places-to-visit/taboga-island/', operator: localized('Municipio de Taboga (jurisdicción local)', 'Municipality of Taboga (local jurisdiction)', '塔沃加市政府（地方辖区）') },
  veracruz: { url: 'https://www.gacetaoficial.gob.pa/storage/gacetas/2026/11/30662_E/105962.pdf', operator: localized('Municipio de Arraiján', 'Municipality of Arraiján', '阿赖汉市政府') },
  wetlands: { url: 'https://www.audubonpanama.org/aves-de-panama/monitoreo-invernal-del-playero-occidental.html', operator: localized('Ministerio de Ambiente (refugio de vida silvestre)', 'Ministry of Environment (wildlife refuge)', '巴拿马环境部（野生动物保护区）') },
  omar: { url: 'https://parqueomar.gob.pa/nuestro-parque/', operator: localized('Despacho de la Primera Dama', 'Office of the First Lady', '巴拿马第一夫人办公室') },
  andres: { url: 'https://www.jcbellavista.gob.pa/reservas', operator: localized('Junta Comunal de Bella Vista (reservas de espacios)', 'Bella Vista Community Board (space reservations)', '贝拉维斯塔社区委员会（场地预约）') },
  plaza: { url: 'https://mupa.gob.pa/avanza-rescate-de-arquitectura-historica-de-la-peatonal-de-la-central/', operator: municipality },
  afro: { url: 'https://micultura.gob.pa/wp-content/uploads/2025/09/1.-MUSEO-AFROANTILLANO-2025.pdf', operator: culture },
  station: { url: 'https://micultura.gob.pa/2025/09/17/restauracion-del-museo-antropologico-reina-torres-de-arauz-avanza-a-buen-ritmo/', operator: culture },
  martires: { url: 'https://visitcanaldepanama.com/es/sitios-de-interes/monumento-a-los-martires-del-9-de-enero-de-1964/', operator: acp },
  aduana: { url: 'https://www.gacetaoficial.gob.pa/storage/gacetas/2025/06/30291_A/112455.pdf', operator: localized('Patronato de Portobelo y San Lorenzo', 'Portobelo and San Lorenzo governing board', '波托韦洛与圣洛伦索管理委员会') },
  chame: { url: 'https://chame.municipios.gob.pa/sitios/', operator: localized('Municipio de Chame (jurisdicción local)', 'Municipality of Chame (local jurisdiction)', '查梅市政府（地方辖区）') },
  portopark: { url: 'https://es.tourismpanama.com/lugares-para-visitar/portobelo/cosas-para-hacer/aire-libre-y-naturaleza/senderismo/', operator: environment },
  tour: { url: tourism },
};

export const nearbyPlaces = places;
export type NearbyPlace = (typeof nearbyPlaces)[number];

export function nearbyAddress(place: NearbyPlace, locale: Locale) {
  if (locale === 'es') return place.address;
  return addresses[place.slug as keyof typeof addresses][locale];
}

export function nearbySource(place: NearbyPlace) {
  return sources[place.source] ?? sources.tour;
}

type RatingPlatform = 'google' | 'wanderlog' | 'tripadvisor';

type PlaceRating = {
  id?: string;
  rating: number;
  count: number;
  source?: RatingPlatform;
  url?: string;
};

export const placeRatings = ratings as Record<string, PlaceRating>;

export function placeMap(place: NearbyPlace) {
  const listing = placeRatings[place.slug];
  const placeId = listing?.id ? `&query_place_id=${encodeURIComponent(listing.id)}` : '';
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
  mapFor: localized('Mapa de', 'Map for', '打开地图：'),
  about: localized('Acerca de', 'About', '关于'),
  management: localized('Gestión y contexto', 'Management and background', '管理主体与景点背景'),
  managementQuestion: localized('¿Qué entidad se encarga de este lugar?', 'Who looks after this site?', '这里由谁管理？'),
  route: localized('Recorrido recomendado', 'Suggested route', '建议游览路线'),
  viewpoints: localized('Puntos para fotografiar', 'Where to take photos', '拍照机位'),
  gallery: localized('Fotos del lugar', 'Photos of the site', '实景照片'),
  archivePhoto: localized('Fotografía histórica y fuente', 'Historical photograph and source', '历史照片与来源'),
  featured: localized('Explora los alrededores', 'Explore nearby', '周边游览'),
  reviews: localized('Opiniones de visitantes', 'Visitor reviews', '游客评价'),
  ratingSource: {
    google: localized('Google Maps', 'Google Maps', 'Google 地图'),
    wanderlog: localized('Google Maps vía Wanderlog', 'Google Maps via Wanderlog', 'Google 地图（Wanderlog 转录）'),
    tripadvisor: localized('Tripadvisor', 'Tripadvisor', 'Tripadvisor'),
  },
  ratingChecked: localized('consulta: 11 de diciembre de 2026', 'checked December 11, 2026', '查询于 2026 年 12 月 11 日'),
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

export const visitDetails: Record<string, { hours?: Record<Locale, string>; admission?: Record<Locale, string>; source?: string }> = {
  soberania: {
    hours: localized('Horario general 08:00–16:00 todos los días; los senderos tienen sus propios accesos.', 'General park hours are 08:00–16:00 daily; individual trails have their own access arrangements.', '公园常规时段为每日 08:00–16:00，各步道按本身入口安排通行。'),
    source: 'https://miambiente.gob.pa/miambiente-invita-a-conocer-sus-parques-nacionales-y-reservas-de-vida-silvestre/',
  },
  'altos-campana': {
    hours: localized('Parque 08:00–16:00 todos los días; mirador Caja de Agua 06:00–18:00.', 'Park 08:00–16:00 daily; Caja de Agua lookout 06:00–18:00.', '公园每日 08:00–16:00，卡哈德阿瓜观景台 06:00–18:00。'),
    source: 'https://miambiente.gob.pa/miambiente-invita-a-conocer-sus-parques-nacionales-y-reservas-de-vida-silvestre/',
  },
  ancon: {
    hours: localized('Todos los días 06:00–18:00.', 'Daily 06:00–18:00.', '每日 06:00–18:00。'),
    source: 'https://miambiente.gob.pa/miambiente-informa-nuevo-horario-de-la-reserva-natural-cerro-ancon/',
  },
  'museo-libertad': {
    hours: localized('Martes a viernes 09:30–16:00, taquilla hasta las 15:30; sábado y domingo 10:00–18:00, taquilla hasta las 17:15. Lunes cerrado.', 'Tuesday to Friday 09:30–16:00, ticket desk until 15:30; Saturday and Sunday 10:00–18:00, ticket desk until 17:15. Closed Monday.', '周二至周五 09:30–16:00，售票至 15:30；周六、周日 10:00–18:00，售票至 17:15。周一闭馆。'),
    admission: localized('Turistas y no residentes: adultos B/.12, menores de 6 a 17 años B/.9.', 'Tourists and nonresidents: adults B/.12, ages 6–17 B/.9.', '游客与非居民成人 12 巴波亚，6–17 岁 9 巴波亚。'),
  },
  'museo-afroantillano': {
    admission: localized('Entrada gratuita según la ficha de MiCultura.', 'Free admission according to the Ministry of Culture visitor sheet.', '按巴拿马文化部参观资料免费入馆。'),
  },
  summit: {
    hours: localized('Martes a domingo, 08:00–16:00. Último ingreso a las 15:30. Lunes cerrado.', 'Tuesday to Sunday, 08:00–16:00. Last entry at 15:30. Closed Monday.', '周二至周日 08:00–16:00，15:30 停止入场。周一闭园。'),
  },
  chagres: {
    hours: localized('Horario habitual: 08:00–16:00. Revisa los avisos de MiAmbiente antes de salir.', 'Usual hours: 08:00–16:00. Check Ministry of Environment notices before leaving.', '通常开放时间为 08:00–16:00，出发前查看环境部公告。'),
    admission: localized('Registro en la sede administrativa y pago en el portal de MiAmbiente.', 'Register at the administrative office and pay on the Ministry of Environment portal.', '在管理办公室登记，并通过巴拿马环境部平台缴费。'),
  },
  miraflores: {
    hours: localized('Todos los días 08:00–18:00. La taquilla cierra a las 17:00.', 'Daily 08:00–18:00. The ticket desk closes at 17:00.', '每日 08:00–18:00，售票处 17:00 关闭。'),
    admission: localized('No residentes: B/.17,22 adultos, B/.7,22 de 6 a 12 años. Menores de 6 años gratis.', 'Nonresidents: B/.17.22 for adults and B/.7.22 for ages 6–12. Children under 6 enter free.', '非居民成人 17.22 巴波亚，6–12 岁儿童 7.22 巴波亚，未满 6 岁免费。'),
  },
  'agua-clara': {
    hours: localized('Todos los días, 08:00–17:00. La taquilla cierra a las 15:30.', 'Daily, 08:00–17:00. The ticket desk closes at 15:30.', '每日 08:00–17:00，售票处 15:30 关闭。'),
    admission: localized('No residentes: B/.10 adultos, B/.5 de 6 a 12 años. Menores de 6 años gratis.', 'Nonresidents: B/.10 for adults and B/.5 for ages 6–12. Children under 6 enter free.', '非居民成人 10 巴波亚，6–12 岁儿童 5 巴波亚，未满 6 岁免费。'),
  },
  'rainforest-discovery': {
    hours: localized('Todos los días, 07:00–17:00. La taquilla cierra a las 16:00.', 'Daily 07:00–17:00. The ticket desk closes at 16:00.', '每日 07:00–17:00，售票处 16:00 关闭。'),
    admission: localized('Extranjeros: US$30; residentes: US$12; niños de 6 a 12 años: US$5.', 'International visitors: US$30; residents: US$12; children ages 6–12: US$5.', '国际游客 30 美元，居民 12 美元，6至12岁儿童 5 美元。'),
  },
  'canal-interactivo': {
    hours: localized('Martes a domingo, 09:00–17:00. La taquilla cierra a las 16:30.', 'Tuesday to Sunday, 09:00–17:00. The ticket desk closes at 16:30.', '周二至周日 09:00–17:00，售票处 16:30 关闭。'),
    admission: localized('Entrada gratuita.', 'Free admission.', '免费入场。'),
  },
  'edificio-administracion': {
    hours: localized('Lunes a viernes, 07:00–16:00; cerrado los fines de semana.', 'Monday to Friday, 07:00–16:00; closed on weekends.', '周一至周五 07:00–16:00，周末关闭。'),
    admission: localized('Entrada gratuita, sin reserva.', 'Free admission with no advance reservation.', '免费入场，无须预约。'),
  },
  'gatun-locks': {
    hours: localized('Mirador: todos los días, 08:30–16:30.', 'Viewpoint: daily, 08:30–16:30.', '观景台每日 08:30–16:30 开放。'),
    admission: localized('El boleto del Centro de Visitantes de Agua Clara incluye el mirador.', 'The Agua Clara Visitor Center ticket includes the viewpoint.', '阿瓜克拉拉游客中心门票包含旧船闸观景台。'),
  },
  metropolitano: {
    source: 'https://cdn.parquemetropolitano.org/wp-content/uploads/PNM-PRO-AC-001_Procedimiento_de_Entrada.pdf',
    hours: localized('Entrada diaria 07:00–16:30; salida hasta las 17:00.', 'Daily entry 07:00–16:30; exit by 17:00.', '每日 07:00–16:30 入园，17:00 前离园。'),
    admission: localized('Los visitantes mayores de 3 años pagan la entrada en el centro de visitantes.', 'Visitors over 3 pay admission at the visitor center.', '超过 3 岁的游客在游客中心缴费入园。'),
  },
  biomuseo: {
    hours: localized('Martes a domingo. Consulta el horario de la fecha de tu visita en el sitio del museo.', 'Tuesday to Sunday. See the museum site for hours on your chosen date.', '周二至周日开放，具体日期的起止时间见博物馆官网。'),
    admission: localized('Tarifa internacional: adultos B/.20; menores de 5 a 17 años B/.12.', 'International admission: adults B/.20; ages 5–17 B/.12.', '国际游客成人 20 巴波亚，5–17 岁 12 巴波亚。'),
  },
  'panama-viejo': {
    hours: localized('Martes a domingo 08:30–17:30; última compra a las 16:30.', 'Tuesday to Sunday, 08:30–17:30; ticket desk closes at 16:30.', '周二至周日 08:30–17:30，售票处 16:30 关闭。'),
    admission: localized('Entradas en taquilla. Los menores de 6 años entran gratis en visitas familiares.', 'Buy tickets at the desk. Children under six enter free on family visits.', '可在售票处购票；家庭参观时，未满 6 岁的儿童免费。'),
  },
  'museo-del-canal': {
    hours: localized('Martes a domingo 09:00–18:00; última admisión a las 17:30.', 'Tuesday to Sunday, 09:00–18:00; last admission at 17:30.', '周二至周日 09:00–18:00，17:30 停止入场。'),
    admission: localized('La visita guiada requiere entrada al museo. Consulta los precios por categoría en la boletería oficial.', 'Guided tours require museum admission. See the official ticket page for prices by category.', '参加馆内导览须持博物馆门票，各票种价格见官方售票页。'),
  },
  'museo-mola': {
    hours: localized('Martes a viernes 10:00–16:30; sábados y domingos 10:00–17:00. Lunes cerrado.', 'Tuesday to Friday 10:00–16:30; Saturday and Sunday 10:00–17:00. Closed Monday.', '周二至周五 10:00–16:30，周六、周日 10:00–17:00，周一闭馆。'),
    admission: localized('Entrada gratuita.', 'Free admission.', '免费入馆。'),
  },
  'sendero-el-charco': {
    hours: localized('Martes a domingo 08:00–16:00. Lunes cerrado por mantenimiento.', 'Tuesday to Sunday, 08:00–16:00. Closed Monday for maintenance.', '周二至周日 08:00–16:00，周一关闭维护。'),
    admission: localized('El sendero es gratuito. Los baños secos y merenderos tienen tarifa propia.', 'The trail is free. Dry toilets and picnic facilities charge separately.', '步道免费，干式厕所与野餐设施另有使用费用。'),
  },
  'punta-galeta': {
    hours: localized('El laboratorio está cerrado al público general. Participa solo en una actividad confirmada por el Smithsonian.', 'The laboratory is closed to the general public. Visit only for an activity confirmed by the Smithsonian.', '实验室暂不对一般公众开放，仅参加史密森尼研究所已确认的活动。'),
    admission: localized('La participación se organiza con el Smithsonian.', 'Participation is arranged through the Smithsonian.', '活动通过史密森尼研究所安排。'),
  },
  'barro-colorado': {
    admission: localized('Visita con reserva previa a través del Smithsonian.', 'Advance reservation through the Smithsonian.', '须通过史密森尼热带研究所提前预约。'),
  },
};
