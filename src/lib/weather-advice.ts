/**
 * 面向普通游客的天气智能建议引擎。
 *
 * 设计目标：不输出气象术语，而是把天气数据翻译成「我该穿什么 / 我该去哪玩 / 我该带什么」
 * 这类可以直接执行的动作建议，并根据蒂尔卡拉（乌马瓦卡峡谷，海拔约 2,465 米）的
 * 山地/峡谷地理特征做了场景适配：高原强紫外线、昼夜温差、午后雷雨、山洪与石阶湿滑、
 * 大风与能见度。
 *
 * 该模块为纯函数 + 纯字符串，不依赖任何运行时环境，可同时用于：
 *  - 服务端渲染（Astro 页面）
 *  - 客户端刷新（site.ts）
 */
import { wxKind } from './wx-kind';

export type AdviceGroup = 'outfit' | 'activity' | 'gear';
export type RiskLevel = 'high' | 'medium';

export interface AdviceItem {
  icon: string;
  text: string;
}

export interface RiskItem extends AdviceItem {
  level: RiskLevel;
}

export interface AdviceResult {
  risks: RiskItem[];
  outfit: AdviceItem[];
  activity: AdviceItem[];
  gear: string[];
}

export interface AdviceInput {
  /** 当前气温 ℃ */
  temp: number;
  /** 体感温度 ℃ */
  feels: number;
  /** 相对湿度 % */
  humidity: number;
  /** 持续风速 km/h */
  wind: number;
  /** 阵风 km/h */
  gust: number;
  /** 当前紫外线指数 */
  uv: number;
  /** WMO 天气代码 */
  code: number;
  /** 今日最高气温 ℃ */
  tmax: number;
  /** 今日最低气温 ℃ */
  tmin: number;
  /** 今日降水概率 % */
  pop: number;
  /** 今日累计降水量 mm */
  precipSum: number;
}

export interface AdviceLabels {
  title: string;
  risk: string;
  outfit: string;
  activity: string;
  gear: string;
  noRisk: string;
}

/* ────────────── 风力等级（蒲福风级，km/h → 级） ────────────── */

const BEAUFORT: number[] = [1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103, 118];

export function windLevel(kmh: number): number {
  const v = Number(kmh);
  if (!Number.isFinite(v) || v <= 0) return 0;
  let level = 0;
  for (let i = 0; i < BEAUFORT.length; i += 1) {
    if (v >= BEAUFORT[i]) level = i + 1;
  }
  return level;
}

/* ────────────── 文案库 ────────────── */

const MSG: Record<string, Record<string, string>> = {
  zh: {
    'risk.storm': '谨防雷电：不要在遗址高地、空旷处或孤立树下停留，远离金属围栏，遇雷雨请立即下撤至低处或室内。',
    'risk.heavyRain': '降雨较强，请避开峡谷低洼地带与干涸河床（有山洪风险），石阶湿滑，不建议继续登顶。',
    'risk.windHigh': '大风天气，远离崖边、孤立树木与临时搭建物，高处观景台请扶稳栏杆。',
    'risk.windStrong': '风力偏大，帽子等轻便物品容易被吹落，在高处请站稳、注意脚下。',
    'risk.snow': '可能出现积雪或结冰，石阶湿滑，请穿防滑鞋并注意保暖。',
    'risk.uvExtreme': '紫外线极强：这里海拔约 2,465 米，短时间也可能晒伤，请务必做好防晒。',
    'risk.fog': '能见度较低，峡谷全景与远山视野受限，石径湿滑请放慢脚步。',
    'risk.heat': '白天气温较高，请避开正午时段，注意补水防暑。',

    'outfit.rainWind': '风雨较大，建议穿防水外套，避免宽松长裙与易湿的鞋子。',
    'outfit.lightRain': '有小雨，路面湿滑，建议穿防水防滑的鞋子。',
    'outfit.heavyRain': '降雨明显，建议穿防水外套与防水鞋，避免衣物被淋湿。',
    'outfit.range': '昼夜温差大，建议备一件外套，方便随时增减衣物。',
    'outfit.cold': '气温偏低，注意防寒保暖，建议厚外套搭配围巾。',
    'outfit.hot': '气温较高，建议轻薄透气的衣物，并尽量避开正午外出。',
    'outfit.warm': '白天温暖舒适，建议轻薄透气的衣物。',
    'outfit.windyCold': '风大且气温偏低，风寒效应明显，建议加穿防风保暖衣物。',
    'outfit.mild': '气温舒适，建议轻便衣物并随身带一件薄外套。',

    'activity.storm': '雷雨天气，遗址高地与空旷处存在危险，建议调整行程、改为室内参观。',
    'activity.heavyRain': '不建议进行户外游览，高处观景台与露天区域可能临时关闭。',
    'activity.rainLikely': '降水概率较高，建议优先安排博物馆等室内场馆，登顶与户外石径游览可考虑改期。',
    'activity.lightRain': '有小雨，露天观景体验一般，可适当缩短户外停留时间。',
    'activity.sunThenRain': '上午天气晴朗、午后降水概率较高，建议把户外游览与登顶安排在上午，下午转向博物馆等室内场馆。',
    'activity.windHigh': '大风天气，户外与高处项目大概率关闭，建议调整行程。',
    'activity.windy': '风力偏大，高处观景台的体验会受影响，请注意安全。',
    'activity.fog': '雾气较浓，不适合观景看山，建议等能见度好转后再前往高处。',
    'activity.snow': '可能出现积雪或结冰，部分步道可能封闭，请留意现场提示。',
    'activity.clear': '天气晴朗，非常适合户外游览与登高观景，也是拍摄峡谷全景与日出日落的好时机。',
    'activity.cloudy': '光线柔和不刺眼，很适合拍照，也适合长时间在遗址内漫步。',
    'activity.uv': '日照极强，建议把主要户外活动安排在上午或傍晚，避开正午暴晒。',
    'activity.heat': '天气炎热，建议缩短户外游玩时间，多安排阴凉处与室内休息。',
    'activity.default': '天气总体适合游览，可按常规路线参观遗址、博物馆与观景台。',

    'gear.umbrella': '雨伞或雨衣',
    'gear.foldableUmbrella': '折叠伞',
    'gear.raincoat': '雨衣（风大时比长柄伞更安全）',
    'gear.sun': '防晒霜、墨镜、遮阳帽',
    'gear.layer': '一件可增减的外套',
    'gear.winter': '厚外套、围巾、手套',
    'gear.hydrate': '防暑降温用品',
    'gear.windHat': '固定好帽子等轻便物品',
    'gear.grip': '防滑鞋',
    'gear.dry': '润唇膏与保湿用品（空气干燥）',
    'gear.water': '充足饮用水',
  },
  en: {
    'risk.storm': 'Lightning risk: do not stay on the high, open parts of the site or under isolated trees. Keep away from metal railings and move down or indoors at once.',
    'risk.heavyRain': 'Heavy rainfall: avoid the low, narrow parts of the gorge and dry riverbeds (flash-flood risk). Stone steps become slippery — it is best not to continue to the summit.',
    'risk.windHigh': 'Strong winds: stay away from cliff edges, isolated trees and temporary structures, and hold the railings on high viewpoints.',
    'risk.windStrong': 'Fairly strong wind: hats and light items blow away easily — keep your footing and watch the path on high ground.',
    'risk.snow': 'Snow or ice is possible. Stone steps get slippery — wear grippy shoes and dress warmly.',
    'risk.uvExtreme': 'Extreme UV: at around 2,465 m above sea level you can burn quickly. Sun protection is essential.',
    'risk.fog': 'Low visibility: the gorge panorama and distant peaks will be obscured, and stone paths are damp — take it slowly.',
    'risk.heat': 'Hot daytime conditions: avoid the midday hours and stay hydrated.',

    'outfit.rainWind': 'Wind and rain: wear a waterproof jacket and avoid loose skirts and shoes that soak through.',
    'outfit.lightRain': 'Light rain: paths are slippery — wear waterproof, grippy footwear.',
    'outfit.heavyRain': 'Steady rain: wear a waterproof jacket and waterproof shoes to stay dry.',
    'outfit.range': 'A big day-night temperature swing: bring a jacket you can add or remove easily.',
    'outfit.cold': 'Cold conditions: dress for warmth with a thick jacket and a scarf.',
    'outfit.hot': 'Warm conditions: choose light, breathable clothing and avoid going out at midday.',
    'outfit.warm': 'Warm and comfortable by day: light, breathable clothing works well.',
    'outfit.windyCold': 'Windy and chilly — the wind chill is noticeable. Add windproof, warm layers.',
    'outfit.mild': 'Comfortable temperatures: light clothing plus a thin jacket you can carry.',

    'activity.storm': 'Thunderstorms make the high, open parts of the site dangerous. Rethink your plans and switch to indoor visits.',
    'activity.heavyRain': 'Outdoor visiting is not advisable; high viewpoints and open areas may close temporarily.',
    'activity.rainLikely': 'A high chance of rain: prioritise indoor options such as the museum, and consider postponing the climb and outdoor trails.',
    'activity.lightRain': 'Light rain will make open-air viewpoints less enjoyable — consider shortening your time outside.',
    'activity.sunThenRain': 'Clear in the morning with a good chance of rain later: plan outdoor exploring and the climb for the morning, and move to indoor options such as the museum in the afternoon.',
    'activity.windHigh': 'In strong winds, outdoor and high-ground activities are likely to close. Adjust your plans.',
    'activity.windy': 'Fairly strong wind will affect the experience at high viewpoints — take care.',
    'activity.fog': 'Thick fog makes this a poor time for views — wait for visibility to improve before heading up.',
    'activity.snow': 'Snow or ice may close some trails. Watch for on-site notices.',
    'activity.clear': 'Clear skies: excellent for outdoor exploring and climbing to the viewpoints, and a great time to photograph the gorge and the sunrise or sunset.',
    'activity.cloudy': 'Soft, even light — ideal for photography and for long, unhurried walks around the site.',
    'activity.uv': 'The sun is very intense: plan your main outdoor activities for the morning or late afternoon and avoid the midday burn.',
    'activity.heat': 'Hot weather: shorten outdoor time and build in shade and indoor breaks.',
    'activity.default': 'Conditions are generally good for visiting — the ruins, museum and viewpoints can be enjoyed as usual.',

    'gear.umbrella': 'Umbrella or rain jacket',
    'gear.foldableUmbrella': 'Folding umbrella',
    'gear.raincoat': 'Rain jacket (safer than a long umbrella in wind)',
    'gear.sun': 'Sunscreen, sunglasses, sun hat',
    'gear.layer': 'A jacket you can add or remove',
    'gear.winter': 'Thick jacket, scarf, gloves',
    'gear.hydrate': 'Heat-relief items',
    'gear.windHat': 'Secure hats and light items',
    'gear.grip': 'Grippy footwear',
    'gear.dry': 'Lip balm and moisturiser (dry air)',
    'gear.water': 'Plenty of drinking water',
  },
  es: {
    'risk.storm': 'Riesgo de rayos: no permanezcas en las partes altas y abiertas del sitio ni bajo árboles aislados. Aléjate de las rejas metálicas y baja a un lugar bajo o interior de inmediato.',
    'risk.heavyRain': 'Lluvia intensa: evitá las zonas bajas y angostas de la quebrada y los cauces secos (riesgo de crecida repentina). Las escaleras de piedra se vuelven resbaladizas: conviene no continuar hasta la cima.',
    'risk.windHigh': 'Viento fuerte: alejate de los bordes de barranco, árboles aislados y estructuras provisorias, y sujetate a las barandas en los miradores altos.',
    'risk.windStrong': 'Viento bastante fuerte: gorros y objetos livianos vuelan con facilidad; afirmá el paso y mirá dónde pisás en las zonas altas.',
    'risk.snow': 'Puede haber nieve o hielo. Las escaleras de piedra se ponen resbaladizas: usá calzado con agarre y abrigate.',
    'risk.uvExtreme': 'UV extremo: a unos 2.465 m sobre el nivel del mar te podés quemar rápido. La protección solar es imprescindible.',
    'risk.fog': 'Visibilidad reducida: el panorama de la quebrada y los cerros lejanos quedarán cubiertos y los senderos de piedra están húmedos. Andá con calma.',
    'risk.heat': 'Calor durante el día: evitá las horas del mediodía y mantenete hidratado.',

    'outfit.rainWind': 'Viento y lluvia: usá campera impermeable y evitá polleras sueltas y calzado que se empape.',
    'outfit.lightRain': 'Lluvia leve: los senderos están resbaladizos; usá calzado impermeable y con buen agarre.',
    'outfit.heavyRain': 'Lluvia marcada: usá campera y calzado impermeables para mantenerte seco.',
    'outfit.range': 'Gran amplitud térmica entre día y noche: llevá una campera que puedas poner o sacar con facilidad.',
    'outfit.cold': 'Frío: abrigate con campera gruesa y bufanda.',
    'outfit.hot': 'Calor: elegí ropa liviana y transpirable y evitá salir al mediodía.',
    'outfit.warm': 'Día cálido y agradable: la ropa liviana y transpirable es la mejor opción.',
    'outfit.windyCold': 'Viento y frío: la sensación térmica baja de forma notoria. Sumá capas abrigadas y cortaviento.',
    'outfit.mild': 'Temperaturas agradables: ropa liviana y una campera fina para llevar encima.',

    'activity.storm': 'Con tormenta eléctrica, las zonas altas y abiertas del sitio son peligrosas. Replanteá el plan y pasá a visitas bajo techo.',
    'activity.heavyRain': 'No es recomendable hacer visita al aire libre; los miradores altos y las áreas abiertas pueden cerrar temporalmente.',
    'activity.rainLikely': 'Alta probabilidad de lluvia: priorizá opciones bajo techo como el museo y considerá postergar la subida y los senderos.',
    'activity.lightRain': 'Con lluvia leve los miradores al aire libre se disfrutan menos; considerá acortar el tiempo afuera.',
    'activity.sunThenRain': 'Mañana despejada y probabilidad de lluvia por la tarde: conviene hacer el recorrido al aire libre y la subida por la mañana, y pasar a opciones bajo techo como el museo por la tarde.',
    'activity.windHigh': 'Con viento fuerte es probable que cierren las actividades al aire libre y en altura. Ajustá tu plan.',
    'activity.windy': 'El viento bastante fuerte afecta la experiencia en los miradores altos. Andá con cuidado.',
    'activity.fog': 'Con niebla densa no es buen momento para las vistas: esperá a que mejore la visibilidad antes de subir.',
    'activity.snow': 'La nieve o el hielo pueden cerrar algunos senderos. Atendé los avisos en el sitio.',
    'activity.clear': 'Cielo despejado: excelente para recorrer al aire libre y subir a los miradores, y un gran momento para fotografiar la quebrada y el amanecer o el atardecer.',
    'activity.cloudy': 'Luz suave y pareja: ideal para fotografiar y para caminar largo rato por el sitio.',
    'activity.uv': 'El sol es muy intenso: ubicá las actividades al aire libre en la mañana o al final de la tarde y evitá el mediodía.',
    'activity.heat': 'Hace calor: acortá el tiempo al aire libre e incluí sombra y pausas bajo techo.',
    'activity.default': 'Las condiciones son en general buenas para visitar: podés recorrer las ruinas, el museo y los miradores como siempre.',

    'gear.umbrella': 'Paraguas o campera de lluvia',
    'gear.foldableUmbrella': 'Paraguas plegable',
    'gear.raincoat': 'Campera impermeable (más segura que un paraguas largo con viento)',
    'gear.sun': 'Protector solar, lentes de sol, gorro',
    'gear.layer': 'Una campera que puedas poner o sacar',
    'gear.winter': 'Campera gruesa, bufanda, guantes',
    'gear.hydrate': 'Elementos para el calor',
    'gear.windHat': 'Sujetá gorros y objetos livianos',
    'gear.grip': 'Calzado con agarre',
    'gear.dry': 'Protector labial y crema hidratante (aire seco)',
    'gear.water': 'Agua suficiente',
  },
  it: {
    'risk.storm': 'Rischio fulmini: non restare nelle parti alte e aperte del sito né sotto alberi isolati. Allontanati dalle ringhiere metalliche e scendi subito in un luogo basso o al chiuso.',
    'risk.heavyRain': 'Pioggia intensa: evita le zone basse e strette della gola e i letti asciutti dei fiumi (rischio di piena improvvisa). Le scale in pietra diventano scivolose: meglio non proseguire fino alla cima.',
    'risk.windHigh': 'Vento forte: stai lontano dai bordi dei dirupi, dagli alberi isolati e dalle strutture provvisorie, e tieniti alle ringhiere sui belvedere in quota.',
    'risk.windStrong': 'Vento piuttosto forte: cappelli e oggetti leggeri volano via facilmente; fai attenzione ai piedi nelle zone alte.',
    'risk.snow': 'Possibili neve o ghiaccio. Le scale in pietra diventano scivolose: usa scarpe con buon grip e vestiti pesante.',
    'risk.uvExtreme': 'UV estremo: a circa 2.465 m sul livello del mare ci si scotta in fretta. La protezione solare è indispensabile.',
    'risk.fog': 'Visibilità ridotta: il panorama della gola e le cime lontane saranno coperti e i sentieri in pietra sono umidi. Procedi con calma.',
    'risk.heat': 'Caldo diurno: evita le ore di mezzogiorno e mantieniti idratato.',

    'outfit.rainWind': 'Vento e pioggia: indossa una giacca impermeabile ed evita gonne larghe e scarpe che si bagnano.',
    'outfit.lightRain': 'Pioggia leggera: i sentieri sono scivolosi; usa calzature impermeabili con buon grip.',
    'outfit.heavyRain': 'Pioggia decisa: indossa giacca e scarpe impermeabili per restare asciutto.',
    'outfit.range': 'Forte escursione termica tra giorno e notte: porta una giacca facile da mettere e togliere.',
    'outfit.cold': 'Freddo: vestiti pesante con giacca spessa e sciarpa.',
    'outfit.hot': 'Caldo: scegli abiti leggeri e traspiranti ed evita di uscire a mezzogiorno.',
    'outfit.warm': 'Giornata calda e piacevole: abiti leggeri e traspiranti sono la scelta migliore.',
    'outfit.windyCold': 'Vento e freddo: la temperatura percepita cala nettamente. Aggiungi strati caldi e antivento.',
    'outfit.mild': 'Temperature piacevoli: abiti leggeri e una giacca sottile da portare con te.',

    'activity.storm': 'Con temporali elettrici le zone alte e aperte del sito sono pericolose. Rivedi il programma e passa alle visite al coperto.',
    'activity.heavyRain': 'La visita all\u2019aperto non è consigliabile; i belvedere in quota e le aree aperte possono chiudere temporaneamente.',
    'activity.rainLikely': 'Alta probabilità di pioggia: dai priorità alle opzioni al coperto come il museo e valuta di rinviare la salita e i sentieri.',
    'activity.lightRain': 'Con pioggia leggera i belvedere all\u2019aperto si godono meno; valuta di ridurre il tempo all\u2019aperto.',
    'activity.sunThenRain': 'Mattina serena e probabile pioggia nel pomeriggio: programma l\u2019esplorazione all\u2019aperto e la salita al mattino e passa alle opzioni al coperto come il museo nel pomeriggio.',
    'activity.windHigh': 'Con vento forte è probabile che le attività all\u2019aperto e in quota chiudano. Modifica il programma.',
    'activity.windy': 'Il vento piuttosto forte influisce sull\u2019esperienza ai belvedere in quota. Fai attenzione.',
    'activity.fog': 'Con nebbia fitta non è il momento giusto per i panorami: aspetta che la visibilità migliori prima di salire.',
    'activity.snow': 'Neve o ghiaccio possono chiudere alcuni sentieri. Controlla gli avvisi sul posto.',
    'activity.clear': 'Cielo sereno: ottimo per esplorare all\u2019aperto e salire ai belvedere, e un momento ideale per fotografare la gola e l\u2019alba o il tramonto.',
    'activity.cloudy': 'Luce morbida e uniforme: ideale per la fotografia e per lunghe passeggiate nel sito.',
    'activity.uv': 'Il sole è molto intenso: programma le attività principali al mattino o nel tardo pomeriggio ed evita mezzogiorno.',
    'activity.heat': 'Fa caldo: riduci il tempo all\u2019aperto e prevedi ombra e pause al coperto.',
    'activity.default': 'Le condizioni sono nel complesso buone per la visita: puoi percorrere rovine, museo e belvedere come sempre.',

    'gear.umbrella': 'Ombrello o giacca antipioggia',
    'gear.foldableUmbrella': 'Ombrello pieghevole',
    'gear.raincoat': 'Giacca antipioggia (più sicura di un ombrello lungo con vento)',
    'gear.sun': 'Crema solare, occhiali da sole, cappello',
    'gear.layer': 'Una giacca da mettere o togliere',
    'gear.winter': 'Giacca pesante, sciarpa, guanti',
    'gear.hydrate': 'Rimedi per il caldo',
    'gear.windHat': 'Fissa cappelli e oggetti leggeri',
    'gear.grip': 'Calzature con buon grip',
    'gear.dry': 'Burrocacao e crema idratante (aria secca)',
    'gear.water': 'Acqua a sufficienza',
  },
};

function t(locale: string, key: string): string {
  const set = MSG[locale] || MSG.es;
  return set[key] ?? MSG.es[key] ?? key;
}

/* ────────────── 规则引擎 ────────────── */

/**
 * 根据当前天气与今日预报生成分组建议。
 * 仅返回被触发的条目 —— 不满足条件的建议直接隐藏，避免信息堆砌。
 */
export function buildAdvice(input: AdviceInput, locale: string): AdviceResult {
  const m = (key: string) => t(locale, key);
  const kind = wxKind(input.code);

  const wl = windLevel(input.wind);
  const gustLevel = windLevel(input.gust);
  const range = input.tmax - input.tmin;
  const storm = kind === 'storm' || input.code >= 95;
  const heavyRain =
    (input.code >= 63 && input.code <= 67) || input.code === 82 || input.precipSum >= 10;
  const lightRain = kind === 'drizzle' || input.code === 61 || input.code === 80 || input.code === 51;
  const anyRain = lightRain || heavyRain || storm || kind === 'rain' || kind === 'showers';
  const fog = kind === 'fog';
  const snow = kind === 'snow';
  const sunny = kind === 'clear' || kind === 'mostlyClear';
  const overcast = kind === 'overcast' || kind === 'partly';
  const rainLikely = input.pop >= 60;
  const dryAir = input.humidity > 0 && input.humidity <= 30;

  const risks: RiskItem[] = [];
  const outfit: AdviceItem[] = [];
  const activity: AdviceItem[] = [];
  const gear: string[] = [];

  /* ── 风险提醒：优先级最高，置顶显示 ── */
  if (storm) risks.push({ level: 'high', icon: '⛈️', text: m('risk.storm') });
  if (heavyRain) risks.push({ level: 'high', icon: '🌧️', text: m('risk.heavyRain') });
  if (wl >= 7 || gustLevel >= 9) risks.push({ level: 'high', icon: '💨', text: m('risk.windHigh') });
  if (snow) risks.push({ level: 'high', icon: '🌨️', text: m('risk.snow') });
  if (input.uv >= 9) risks.push({ level: 'medium', icon: '🥵', text: m('risk.uvExtreme') });
  if (fog) risks.push({ level: 'medium', icon: '🌫️', text: m('risk.fog') });
  if (!storm && !heavyRain && wl >= 5 && wl < 7 && gustLevel < 9) {
    risks.push({ level: 'medium', icon: '💨', text: m('risk.windStrong') });
  }
  if (input.tmax >= 32) risks.push({ level: 'medium', icon: '🌡️', text: m('risk.heat') });
  risks.sort((a, b) => (a.level === b.level ? 0 : a.level === 'high' ? -1 : 1));

  /* ── 出行穿搭 ── */
  if (anyRain && wl >= 5) outfit.push({ icon: '🧥', text: m('outfit.rainWind') });
  else if (heavyRain || storm) outfit.push({ icon: '🧥', text: m('outfit.heavyRain') });
  else if (lightRain || anyRain) outfit.push({ icon: '🥾', text: m('outfit.lightRain') });

  if (range > 8) outfit.push({ icon: '🧣', text: m('outfit.range') });

  if (input.tmax <= 10) outfit.push({ icon: '🧥', text: m('outfit.cold') });
  else if (input.tmax >= 32) outfit.push({ icon: '👕', text: m('outfit.hot') });
  else if (input.tmax >= 25) outfit.push({ icon: '👕', text: m('outfit.warm') });

  if (wl >= 6 && input.tmax <= 18) outfit.push({ icon: '🌬️', text: m('outfit.windyCold') });

  if (outfit.length === 0) outfit.push({ icon: '👕', text: m('outfit.mild') });

  /* ── 游玩安排 ── */
  if (storm) activity.push({ icon: '⛈️', text: m('activity.storm') });
  else if (heavyRain) activity.push({ icon: '🌧️', text: m('activity.heavyRain') });
  else if (sunny && rainLikely) activity.push({ icon: '🌦️', text: m('activity.sunThenRain') });
  else if (rainLikely) activity.push({ icon: '🌂', text: m('activity.rainLikely') });
  else if (lightRain) activity.push({ icon: '🌦️', text: m('activity.lightRain') });

  if (wl >= 7 || gustLevel >= 9) activity.push({ icon: '💨', text: m('activity.windHigh') });
  else if (wl >= 5) activity.push({ icon: '🎏', text: m('activity.windy') });

  if (fog) activity.push({ icon: '🌫️', text: m('activity.fog') });
  if (snow) activity.push({ icon: '🌨️', text: m('activity.snow') });

  // 仅在天气稳定时才给「适合户外」的正向建议，避免与降水/大雾提示互相矛盾
  const settled = !anyRain && !rainLikely && !fog && !snow && wl < 5;
  if (settled && sunny) activity.push({ icon: '☀️', text: m('activity.clear') });
  else if (settled && overcast) activity.push({ icon: '📷', text: m('activity.cloudy') });

  if (input.uv >= 8) activity.push({ icon: '🕶️', text: m('activity.uv') });
  if (input.tmax >= 32) activity.push({ icon: '🌡️', text: m('activity.heat') });

  if (activity.length === 0) activity.push({ icon: '🗺️', text: m('activity.default') });

  /* ── 随身物品 ── */
  if (rainLikely) gear.push(m('gear.umbrella'));
  else if (anyRain) gear.push(m('gear.foldableUmbrella'));
  if (heavyRain || storm) gear.push(m('gear.raincoat'));
  if (input.uv >= 5 || sunny) gear.push(m('gear.sun'));
  if (range > 8 || input.tmax < 22) gear.push(m('gear.layer'));
  if (input.tmax <= 10) gear.push(m('gear.winter'));
  if (input.tmax >= 30) gear.push(m('gear.hydrate'));
  if (wl >= 5) gear.push(m('gear.windHat'));
  if (fog || snow || lightRain) gear.push(m('gear.grip'));
  if (dryAir) gear.push(m('gear.dry'));
  gear.push(m('gear.water'));

  return { risks, outfit, activity, gear: [...new Set(gear)] };
}

/* ────────────── 渲染（服务端与客户端共用） ────────────── */

const ESC_MAP: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

function esc(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"]/g, (c) => ESC_MAP[c] || c);
}

/**
 * 输出建议区块的 HTML 字符串。
 * 服务端通过 set:html 注入，客户端在数据刷新后用同样的函数重绘，保证两端一致。
 */
export function renderAdviceHtml(result: AdviceResult, labels: AdviceLabels): string {
  const hasHigh = result.risks.some((r) => r.level === 'high');
  const riskBlock = result.risks.length
    ? `<div class="wx-risk${hasHigh ? ' is-high' : ''}">
        <div class="wx-risk-title"><span aria-hidden="true">⚠️</span>${esc(labels.risk)}</div>
        <ul class="wx-risk-list">
          ${result.risks
            .map((r) => `<li><span class="wx-risk-icon" aria-hidden="true">${r.icon}</span><span>${esc(r.text)}</span></li>`)
            .join('')}
        </ul>
      </div>`
    : `<div class="wx-risk is-ok">
        <div class="wx-risk-title"><span aria-hidden="true">✅</span>${esc(labels.noRisk)}</div>
      </div>`;

  const card = (icon: string, title: string, items: string[], cls = '') =>
    `<div class="wx-advice-card${cls}">
      <div class="wx-advice-title"><span aria-hidden="true">${icon}</span>${esc(title)}</div>
      <ul class="wx-advice-list">${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
    </div>`;

  const gearCard = `<div class="wx-advice-card wx-advice-card--gear">
      <div class="wx-advice-title"><span aria-hidden="true">🎒</span>${esc(labels.gear)}</div>
      <div class="wx-chips">${result.gear.map((item) => `<span class="wx-chip">${esc(item)}</span>`).join('')}</div>
    </div>`;

  return `<div class="wx-advice">
      <div class="wx-advice-heading"><span aria-hidden="true">🧭</span>${esc(labels.title)}</div>
      ${riskBlock}
      <div class="wx-advice-grid">
        ${card('👕', labels.outfit, result.outfit.map((i) => i.text))}
        ${card('🗺️', labels.activity, result.activity.map((i) => i.text))}
        ${gearCard}
      </div>
    </div>`;
}
