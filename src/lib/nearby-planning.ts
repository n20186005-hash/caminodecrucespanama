import type { Locale } from '@/i18n/routing';

const text = (es: string, en: string, zh: string): Record<Locale, string> => ({ es, en, zh });

export const planningLabels = {
  introduction: text('Antes de empezar', 'Start here', '探索与引言'),
  advice: text('Consejos para la visita', 'Visit tips', '游览建议'),
  type: text('Tipo de lugar', 'Type of place', '景点类型'),
  transport: text('Cómo llegar', 'Getting there', '交通方式'),
  discovery: text('Historia, paisaje y experiencias', 'History, landscape and experiences', '历史、景观与核心体验'),
  essentials: text('Antes de salir', 'Before you set out', '游览须知'),
  stay: text('Dónde alojarse', 'Where to stay', '住宿建议'),
  works: text('Acceso y ubicación', 'Address and map', '地址与地图'),
  more: text('Más guías cercanas', 'More nearby guides', '更多周边专页'),
  bestTime: text('¿Cómo elijo la hora de visita?', 'How do I choose a time to visit?', '几点去比较合适？'),
  booking: text('¿Cómo se organiza la entrada?', 'How do I arrange admission?', '门票或预约怎么安排？'),
  equipment: text('¿Qué conviene llevar?', 'What should I bring?', '出发前带什么？'),
};

const profiles = {
  trail: {
    type: text('Área natural y senderos', 'Natural area and trails', '自然保护区与步道'),
    hours: text('Haz la caminata dentro del horario indicado en la entrada del sendero y empieza con tiempo para la vuelta.', 'Walk within the hours posted at your trailhead and leave enough daylight for the return.', '按所选步道入口公布的时段入内，为原路折返预留白天时间。'),
    admission: text('Consulta el acceso de tu sendero por separado de cualquier centro de visitantes o servicio guiado.', 'Check trail access separately from visitor-center or guide fees.', '步道通行与游客中心门票、导览费用分别查询。'),
    advice: text('Para observar aves, camina despacio y detente entre cambios de vegetación. Si el objetivo es el paisaje, organiza la ida y la vuelta alrededor de un mirador.', 'For birds, walk slowly and pause where vegetation changes. If the landscape is your priority, plan an out-and-back around a lookout.', '观鸟时按植被变化放慢步伐，在林缘多停几次。以风景为主时，可选一个观景点作往返目标。'),
    essentials: text('Lleva agua y calzado con agarre. Respeta los cierres del sendero y deja espacio a la fauna.', 'Bring water and shoes with grip. Observe trail closures and give wildlife room.', '带饮用水并穿防滑鞋，遵守步道封闭安排，给野生动物留出距离。'),
  },
  museum: {
    type: text('Museo o centro de interpretación', 'Museum or interpretation center', '博物馆或解说中心'),
    hours: text('El horario de salas y el de última entrada se consultan en la programación del recinto.', 'Use the venue’s published schedule for gallery hours and last admission.', '看馆方公布的展厅开放和最后入场时间，先排室内参观，再排馆外行程。'),
    admission: text('Revisa la entrada general, los descuentos y las visitas guiadas en la información de la institución.', 'Check the venue’s general admission, concessions and guided-tour information.', '在馆方访客信息中分别查看普通票、优惠票与导览。'),
    advice: text('Empieza por la sala de contexto para entender la historia del lugar y deja los detalles de arquitectura o colección para un segundo recorrido.', 'Start with the context gallery, then make a second pass for the architecture or collection details that interest you.', '先看背景展区建立脉络，再回看最感兴趣的建筑或藏品细节。'),
    essentials: text('Consulta la política de fotografías antes de retratar piezas y conserva el comprobante durante el recorrido.', 'Check photography rules before photographing exhibits and keep your admission receipt during the visit.', '拍展品前先阅读馆内规定，参观过程中保留票据。'),
  },
  locks: {
    type: text('Esclusas y mirador de visitantes', 'Locks and visitor lookout', '船闸与游客观景台'),
    hours: text('Organiza el acceso con el centro de visitantes y consulta por separado el tránsito de buques.', 'Plan access through the visitor center and check ship transits separately.', '按游客中心时段安排入场，另查船舶过闸时段。'),
    admission: text('Compra el boleto en el canal oficial del centro y revisa qué miradores incluye.', 'Use the visitor center’s official ticket channel and check which lookouts it includes.', '通过游客中心官方渠道购票，并查看门票包含哪些观景台。'),
    advice: text('Sigue un mismo barco desde la aproximación hasta que cambia de nivel. Así se distingue cada fase del paso sin cambiar continuamente de plataforma.', 'Follow one ship from approach through the change in level so you can see each phase without continually switching platforms.', '跟着同一艘船从靠近闸室看到水位转换，这样不用频繁换观景台也能看清各个步骤。'),
    essentials: text('Lleva agua para la espera y reserva espacio en la baranda para que otras personas puedan ver.', 'Bring water for the wait and leave room for others at the viewing rail.', '带水应对候船时间，在观景栏杆旁给其他游客留出空间。'),
  },
  water: {
    type: text('Lago, isla o corredor navegable', 'Lake, island or navigable reach', '湖泊、岛屿或通航水段'),
    hours: text('Planifica la visita según la hora de embarque y de regreso de tu operador.', 'Plan around your operator’s boarding and return times.', '以运营方的登船和返程时间安排行程。'),
    admission: text('La salida en barco se reserva con el operador. Comprueba si el precio contempla guía, traslados o entrada a tierra.', 'Book the boat trip with the operator. Check whether the fare includes a guide, transfers or landing fees.', '向运营方预订船程，确认船费是否含向导、接驳或上岸费用。'),
    advice: text('Comparte el nombre concreto del muelle con el conductor y reserva el regreso antes de salir.', 'Share the specific pier name with your driver and arrange the return before leaving.', '把具体码头名称发给司机，出发前安排好返程。'),
    essentials: text('Guarda el equipo en una bolsa y sigue las indicaciones de la tripulación para subir, bajar y moverte por cubierta.', 'Protect your equipment in a bag and follow crew instructions for boarding, disembarking and moving on deck.', '把设备收在包里，上下船和在甲板活动时听从船员指引。'),
  },
  engineering: {
    type: text('Infraestructura y patrimonio del canal', 'Canal infrastructure and heritage', '运河基础设施与工程遗产'),
    hours: text('La observación se organiza desde el acceso público, un mirador habilitado o un recorrido autorizado, según el lugar.', 'Plan your visit around the public approach, a designated lookout or an authorized tour for this location.', '按景点性质，从公共入口、开放观景点或获准游览线路观察。'),
    admission: text('Consulta la tarifa del mirador o del recorrido en barco si lo eliges para observar la infraestructura.', 'Check the fee for the lookout or boat tour if you are using one to see the infrastructure.', '若从观景台或游船看工程设施，按相应观景台或船程查询费用。'),
    advice: text('Escoge el lado de observación antes de salir y dedica un segundo punto a ver la relación entre la obra y el canal.', 'Choose your viewing approach before leaving and use a second stop to see how the structure fits into the canal.', '出发前先确定从哪一侧观察，再安排第二个点位理解工程设施与运河的位置关系。'),
    essentials: text('Mantente en la zona autorizada y separa la visita de la circulación de vehículos, barcos y personal de operación.', 'Stay in authorized areas and keep clear of vehicle, ship and operations traffic.', '在许可区域观察，与车流、船运和作业人员保持距离。'),
  },
  public: {
    type: text('Espacio público al aire libre', 'Outdoor public space', '户外公共空间'),
    hours: text('Organiza el recorrido exterior con luz de día. Para actividades o recintos cercados, sigue los horarios de acceso señalizados.', 'Plan the outdoor walk in daylight. Follow posted access times for activities or gated areas.', '在白天安排室外路线，活动场地或有闸门的区域按现场标示时段使用。'),
    admission: text('Separa el paseo exterior de las entradas de museos, actividades y otros recintos que añadas al recorrido.', 'Plan the outdoor walk separately from any tickets for museums, activities or venues you add.', '户外步行与沿途另选的博物馆、活动或室内场馆票务分开安排。'),
    advice: text('Primero ubica el acceso y un punto de regreso. Continúa a pie hacia la vista que más te interese, haciendo las paradas fuera de los pasos de circulación.', 'Locate your starting and return points first. Walk toward the view you want to see and stop clear of through traffic.', '先认好入口与回程点，再朝最感兴趣的景观步行，停留时避开通行路线。'),
    essentials: text('Lleva agua y calzado cómodo. Cruza únicamente por los pasos habilitados.', 'Bring water and comfortable shoes. Use the marked crossings.', '带水，穿舒适的鞋，只走有标示的人行过街处。'),
  },
  heritage: {
    type: text('Patrimonio histórico y cultural', 'Historic and cultural site', '历史文化遗产'),
    hours: text('Haz el recorrido exterior de día y reserva el interior para el horario que publique el recinto.', 'Visit the exterior in daylight and time indoor stops to the venue’s published hours.', '室外部分安排在白天，室内部分按场馆公布时段进入。'),
    admission: text('Consulta la entrada del recinto si vas a añadir salas, exposiciones o funciones al paseo exterior.', 'Check venue admission if you are adding galleries, exhibitions or performances to the outdoor walk.', '如果在外观游览之外还要进展厅、看展或看演出，另查场馆票务。'),
    advice: text('Empieza con la vista completa desde el espacio público y acércate después a los detalles de fachada, muros o señalización.', 'Start with a full view from public space, then move closer to the façade, walls or signage.', '先从公共区域看整体位置，再走近观察立面、墙体或解说牌细节。'),
    essentials: text('Respeta las zonas cerradas y usa los recorridos señalizados. Para fotografiar a personas o el interior, sigue las indicaciones del lugar.', 'Respect closed areas and use the marked route. Follow venue instructions when photographing people or interiors.', '避开封闭区域并沿标示路线走。拍摄人员或室内空间时遵守场所提示。'),
  },
  shore: {
    type: text('Playa y paisaje intermareal', 'Beach and intertidal landscape', '海滩与潮间带景观'),
    hours: text('Elige un tramo de paseo diurno y consulta la marea antes de caminar junto al agua.', 'Choose a daylight walk and check the tide before walking near the water.', '安排白天步行，沿水边走之前先查潮汐。'),
    admission: text('Organiza por separado el acceso por playa y los servicios que uses, como transporte o actividades náuticas.', 'Plan shore access separately from any services you use, such as transport or water activities.', '海岸步行与所选的接驳、水上活动等服务分开安排费用。'),
    advice: text('Localiza una salida clara antes de seguir la orilla y observa las aves desde tierra firme.', 'Identify a clear exit before following the shore and watch birds from firm ground.', '沿岸走之前先认清退出路线，在稳固的岸面上观察鸟类。'),
    essentials: text('Lleva protección solar. Permanece fuera de las zonas de alimentación de aves y de las áreas reservadas a deportes acuáticos.', 'Bring sun protection. Keep out of bird feeding areas and zones reserved for water sports.', '带防晒用品，避开鸟类觅食区及水上运动专用区。'),
  },
};

const profileMembers: Record<keyof typeof profiles, string[]> = {
  trail: ['soberania', 'summit', 'metropolitano', 'chagres', 'ancon', 'rainforest-discovery', 'pipeline-road', 'sendero-plantacion', 'sendero-el-charco', 'altos-campana', 'parque-nacional-portobelo'],
  museum: ['biomuseo', 'punta-culebra', 'museo-del-canal', 'museo-mola', 'museo-libertad', 'canal-interactivo', 'museo-afroantillano'],
  locks: ['miraflores', 'agua-clara', 'gatun-locks'],
  water: ['gatun-lake', 'barro-colorado', 'corte-culebra', 'lago-alajuela', 'taboga'],
  engineering: ['centenario', 'americas', 'gatun-dam', 'pedro-miguel', 'puente-atlantico', 'represa-madden', 'ferrocarril-panama'],
  public: ['gamboa', 'amador', 'mercado-mariscos', 'cinta-costera', 'achiote', 'parque-omar', 'parque-andres-bello', 'plaza-5-mayo'],
  heritage: ['panama-viejo', 'casco-antiguo', 'teatro-nacional', 'plaza-francia', 'catedral-metropolitana', 'portobelo', 'san-lorenzo', 'iglesia-san-felipe', 'monumento-goethals', 'edificio-administracion', 'punta-galeta', 'fuerte-sherman', 'fort-davis', 'antigua-estacion-ferrocarril', 'monumento-martires', 'aduana-portobelo'],
  shore: ['veracruz', 'humedales-costa-del-este', 'punta-chame'],
};

const areas = [
  {
    slugs: ['soberania', 'summit', 'gamboa', 'gatun-lake', 'barro-colorado', 'rainforest-discovery', 'pipeline-road', 'sendero-plantacion', 'sendero-el-charco', 'corte-culebra'],
    stay: text('Gamboa encaja con una salida temprana al bosque. Desde Albrook o Ancón puedes combinar el recorrido con otros sectores de la ciudad y salir hacia el canal por la mañana.', 'Gamboa suits early forest outings. Albrook or Ancón make it easy to combine a watershed trip with time in the city.', '清晨进林可住甘博阿。还要逛城内其他景点时，可在阿尔布鲁克或安孔住宿，次日清早向运河出发。'),
  },
  {
    slugs: ['agua-clara', 'gatun-locks', 'gatun-dam', 'puente-atlantico', 'san-lorenzo', 'fuerte-sherman', 'fort-davis', 'achiote', 'punta-galeta'],
    stay: text('Colón es una base para repartir los recorridos del lado atlántico. Si haces dos paradas, agrúpalas por margen del canal para evitar cruces repetidos.', 'Stay around Colón to split up Atlantic-side trips. If you have two stops, group them by canal bank to avoid repeated crossings.', '游览大西洋一侧可住科隆。若每天安排两个点，尽量按运河同岸组合，减少反复过桥。'),
  },
  {
    slugs: ['portobelo', 'iglesia-san-felipe', 'aduana-portobelo', 'parque-nacional-portobelo'],
    stay: text('Alojarse en Portobelo permite empezar a pie por los sitios del pueblo. Para el parque nacional, organiza el traslado según el punto de entrada del sendero.', 'Stay in Portobelo to start at the town sights on foot. For the national park, plan onward transport around your trailhead.', '住波托韦洛镇上，可以步行先看镇内古迹。去国家公园则按具体步道入口另排接驳。'),
  },
  {
    slugs: ['casco-antiguo', 'museo-del-canal', 'teatro-nacional', 'plaza-francia', 'catedral-metropolitana', 'mercado-mariscos', 'museo-mola', 'plaza-5-mayo', 'museo-afroantillano', 'antigua-estacion-ferrocarril'],
    stay: text('San Felipe es práctico para enlazar plazas y museos a pie. Calidonia facilita el acceso en metro a 5 de Mayo y los desplazamientos al este de la ciudad.', 'San Felipe works well for walking between squares and museums. Calidonia is convenient for the 5 de Mayo metro station and trips east across the city.', '想步行串看广场和博物馆，可住圣费利佩。需要用五月五日站地铁、继续往城市东侧走，则可考虑卡利多尼亚。'),
  },
  {
    slugs: ['amador', 'biomuseo', 'punta-culebra', 'museo-libertad', 'taboga', 'americas'],
    stay: text('Amador permite salir temprano hacia el paseo o su muelle. Ancón y Balboa son otras bases para combinar costa, canal y patrimonio.', 'Amador suits an early start on the waterfront or at the ferry pier. Ancón and Balboa also work for combining coastline, canal and heritage stops.', '想一早去海滨或渡轮码头，可住阿马多尔。若想把海岸、运河和历史建筑串起来，可考虑安孔或巴尔博亚。'),
  },
  {
    slugs: ['miraflores', 'pedro-miguel', 'centenario', 'monumento-goethals', 'edificio-administracion', 'ferrocarril-panama', 'monumento-martires', 'ancon'],
    stay: text('Balboa o Ancón permiten organizar una jornada por la Zona del Canal sin empezar en el extremo oriental de la ciudad. Albrook facilita conectar con el metro y los autobuses.', 'Balboa or Ancón suit a day in the former Canal Zone. Albrook makes it easier to connect to metro and bus services.', '游览原运河区可住巴尔博亚或安孔。需要转乘地铁或巴士时，阿尔布鲁克衔接更方便。'),
  },
  {
    slugs: ['metropolitano', 'panama-viejo', 'cinta-costera', 'humedales-costa-del-este', 'parque-omar', 'parque-andres-bello'],
    stay: text('Bella Vista y San Francisco son bases urbanas para combinar parques con el litoral. Para una salida temprana a los humedales del este, facilita el traslado dormir más cerca de Costa del Este.', 'Bella Vista and San Francisco work as urban bases for parks and the waterfront. Stay closer to Costa del Este for an early visit to the eastern wetlands.', '贝拉维斯塔和圣弗朗西斯科适合串联城市公园与滨海景点。若清晨要看东侧潮滩，住东海岸区附近可缩短车程。'),
  },
  {
    slugs: ['altos-campana', 'veracruz', 'punta-chame'],
    stay: text('Para un inicio temprano en Panamá Oeste, busca alojamiento cerca del desvío que uses. Un traslado desde Ciudad de Panamá también sirve si ya tienes definido el regreso.', 'For an early start in Panamá Oeste, stay near the turnoff you will use. A day trip from Panama City works with the return arranged.', '要一早游览西巴拿马省，可住在所用公路岔口附近。已安排回程车辆时，也可以从巴拿马城当天往返。'),
  },
  {
    slugs: ['chagres', 'lago-alajuela', 'represa-madden'],
    stay: text('Elige una base según el acceso acordado con el operador. Para un paseo al amanecer, evita reservar alojamiento antes de conocer la ubicación exacta del muelle.', 'Choose a base around the approach agreed with your operator. For a dawn outing, get the exact pier location before booking accommodation.', '按运营方约定的入口选住宿。计划清晨出航时，先拿到码头的准确位置再决定住哪里。'),
  },
  {
    slugs: ['canal-interactivo'],
    stay: text('Santiago de Veraguas es la base más directa para llegar a pie desde el centro urbano y continuar por la Interamericana.', 'Santiago de Veraguas is the simplest base for walking from the town center and continuing along the Inter-American Highway.', '住贝拉瓜斯省圣地亚哥市中心，方便步行进馆，之后接上泛美公路继续行程。'),
  },
];

export function planFor(slug: string) {
  const key = (Object.keys(profileMembers) as Array<keyof typeof profiles>)
    .find((profile) => profileMembers[profile].includes(slug));
  const area = areas.find(({ slugs }) => slugs.includes(slug));
  if (!key || !area) throw new Error(`Missing visitor planning data for ${slug}`);
  return { ...profiles[key], stay: area.stay, related: area.slugs.filter((candidate) => candidate !== slug) };
}
