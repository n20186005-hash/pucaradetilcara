import type { Locale } from '../i18n/config';

/**
 * 单景点 SEO 实体绑定配置
 * 集中管理 NAP（名称 / 地址 / 电话）、坐标、地图、周边地标、官方外链，
 * 以及用于实体语义绑定的多语言正文文案。
 * 站点上所有实体信息均从此处取值，确保与 Google 商家资料（GBP）保持一致。
 */
export const ENTITY = {
  domain: 'pucaradetilcara.com',
  siteUrl: 'https://pucaradetilcara.com',
  fullName: 'Pucará de Tilcara',
  shortName: 'Pucará',
  city: 'Tilcara',
  province: 'Jujuy',
  country: 'Argentina',
  countryCode: 'AR',
  postalCode: '4624',
  latitude: -23.5859893,
  longitude: -65.4036763,
  timezone: 'America/Argentina/Jujuy',
  telephone: '+543884221325',
  telephoneDisplay: '+54 388 422-1325',
  mapsShareUrl: 'https://maps.app.goo.gl/Lph5S4oK351NebtFA',
  /** Google Maps 嵌入地址：按语言渲染地图界面，避免所有语种都显示中文地图 */
  mapsEmbedSrc: (lang: string) =>
    `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6498.877495823393!2d-65.4036763!3d-23.585989299999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9404cb47bef2d905%3A0xaa9e60420fb1dc6a!2sPucar%C3%A1%20de%20Tilcara!5e1!3m2!1s${lang}!2s!4v1789006218649!5m2!1s${lang}!2s`,
  govtTourismUrl: 'https://culturayturismo.jujuy.gob.ar',
  govtNationalUrl:
    'https://www.argentina.gob.ar/capital-humano/cultura/monumentos/sitio-arqueologico-pucara-de-tilcara',
  unescoUrl: 'https://whc.unesco.org/es/list/1116/',
  ubaUrl: 'https://tilcara.filo.uba.ar/pucará-de-tilcara',
  tourismPortalUrl: 'https://www.argentina.travel',
  /** 结构化数据与 OG 使用的首图（多图按序） */
  images: [
    'https://pucaradetilcara.com/gallery/pucara-de-tilcara-03.jpg',
    'https://pucaradetilcara.com/gallery/pucara-de-tilcara-01.jpg',
    'https://pucaradetilcara.com/gallery/pucara-de-tilcara-15.jpg',
  ],
  logo: 'https://pucaradetilcara.com/favicon.ico',
  ratingValue: '4.7',
  reviewCount: '17464',
  /** Fecha de la snapshot de Google Maps usada en el sitio (visible en la portada) */
  ratingChecked: 'octubre 2026',
} as const;

export type EntityContent = {
  h1: string;
  /** 首段等位声明（域名含义 ↔ 官方全称语义等同） */
  aboutTitle: string;
  aboutIntro: string;
  /** 地理归属层级面包屑 */
  breadcrumb: string[];
  /** 周边语义集群描述 */
  nearbySentence: string;
  landmarksTitle: string;
  landmarksIntro: string;
  landmarks: { name: string; description: string; image: string }[];
  locationTitle: string;
  locationIntro: string;
  officialTitle: string;
  officialText: string;
  officialLinkLabel: string;
  sourcesTitle: string;
  sourcesIntro: string;
  imageCopyright: string;
  napTitle: string;
  napAddressLabel: string;
  napPhoneLabel: string;
  napNameLabel: string;
};

const NEARBY_IMAGES = [
  'https://pucaradetilcara.com/gallery/pucara-de-tilcara-07.jpg',
  'https://pucaradetilcara.com/gallery/pucara-de-tilcara-15.jpg',
];

export const ENTITY_CONTENT: Record<Locale, EntityContent> = {
  es: {
    h1: 'Pucará de Tilcara: Sitio Arqueológico en Tilcara, Jujuy',
    aboutTitle: 'Sobre el Pucará de Tilcara',
    aboutIntro:
      'Bienvenido al **Pucará de Tilcara**, ampliamente reconocido como el **Pucará** central de la Quebrada de Humahuaca. Ubicado en el corazón de **Tilcara**, **Jujuy**, **Argentina**, este destino es un punto de referencia para los viajeros que visitan la región: una fortaleza preincaica construida por el pueblo omaguaca, en el corazón de la **Quebrada de Humahuaca**, declarada Patrimonio de la Humanidad por la UNESCO en 2003.',
    breadcrumb: ['Pucará de Tilcara', 'Tilcara', 'Jujuy', 'Argentina'],
    nearbySentence:
      'Al visitar el **Pucará de Tilcara**, los viajeros pueden explorar fácilmente otros hitos históricos y puntos de interés cercanos, como el **Cerro de los Siete Colores** y la **Quebrada de Humahuaca**.',
    landmarksTitle: 'Monumentos y Atracciones Cercanas al Pucará',
    landmarksIntro:
      'El Pucará de Tilcara es la puerta de entrada a un corredor patrimonial único. Estos son los lugares que combinan mejor con la visita:',
    landmarks: [
      {
        name: 'Cerro de los Siete Colores',
        description:
          'A unos 25 km, en Purmamarca. Sus franjas de colores lo convierten en el ícono fotográfico del noroeste argentino.',
        image: NEARBY_IMAGES[0],
      },
      {
        name: 'Quebrada de Humahuaca',
        description:
          'Valle de 155 km, Patrimonio de la Humanidad, que une Tilcara, Humahuaca y Purmamarca entre paisajes multicolores.',
        image: NEARBY_IMAGES[1],
      },
    ],
    locationTitle: 'Ubicación y Mapa del Pucará de Tilcara en Tilcara, Jujuy',
    locationIntro:
      'El Pucará de Tilcara se encuentra a unos 1,5 km del centro del pueblo de Tilcara, sobre un cerro a 2.465 m de altitud, con vistas panorámicas de toda la Quebrada de Humahuaca.',
    officialTitle: 'Fuentes oficiales y enlaces de referencia',
    officialText:
      'Para información oficial y actualizada sobre tarifas, horarios y turismo regional, consultá el portal de turismo de la Provincia de Jujuy y la ficha oficial del sitio.',
    officialLinkLabel: 'Portal Oficial de Turismo de Jujuy / Argentina',
    sourcesTitle: 'Fuentes y Referencias',
    sourcesIntro:
      'Esta guía se elabora a partir de fuentes oficiales, académicas y patrimoniales verificables:',
    imageCopyright:
      'Aviso de derechos de imagen: la propiedad y los derechos de autor de todas las imágenes mostradas en este sitio pertenecen a sus fotógrafos originales.',
    napTitle: 'Datos de contacto oficiales',
    napNameLabel: 'Nombre',
    napAddressLabel: 'Dirección',
    napPhoneLabel: 'Teléfono',
  },
  en: {
    h1: 'Pucará de Tilcara: Archaeological Site in Tilcara, Jujuy',
    aboutTitle: 'About Pucará de Tilcara',
    aboutIntro:
      'Welcome to **Pucará de Tilcara**, widely recognized as the central **Pucará** of the Quebrada de Humahuaca. Located in the heart of **Tilcara**, **Jujuy**, **Argentina**, this destination serves as a primary hub for travelers visiting the region — a pre-Inca fortress built by the Omaguaca people, set within the Quebrada de Humahuaca, a UNESCO World Heritage area since 2003.',
    breadcrumb: ['Pucará de Tilcara', 'Tilcara', 'Jujuy', 'Argentina'],
    nearbySentence:
      'When visiting **Pucará de Tilcara**, travelers can easily explore surrounding historical landmarks and points of interest, including the **Hill of Seven Colours (Cerro de los Siete Colores)** and the **Quebrada de Humahuaca**.',
    landmarksTitle: 'Landmarks & Attractions Around Pucará',
    landmarksIntro:
      'Pucará de Tilcara is the gateway to a unique heritage corridor. These are the places that pair best with your visit:',
    landmarks: [
      {
        name: 'Hill of Seven Colours (Cerro de los Siete Colores)',
        description:
          'About 25 km away in Purmamarca. Its layered bands of colour make it the photographic icon of north-west Argentina.',
        image: NEARBY_IMAGES[0],
      },
      {
        name: 'Quebrada de Humahuaca',
        description:
          'A 155 km UNESCO World Heritage valley linking Tilcara, Humahuaca and Purmamarca amid multicoloured landscapes.',
        image: NEARBY_IMAGES[1],
      },
    ],
    locationTitle: 'Location & Map of Pucará de Tilcara in Tilcara, Jujuy',
    locationIntro:
      'Pucará de Tilcara sits about 1.5 km from the town centre of Tilcara, on a hill at 2,465 m altitude with panoramic views over the whole Quebrada de Humahuaca.',
    officialTitle: 'Official sources & reference links',
    officialText:
      'For official and up-to-date information on tickets, opening hours and regional tourism, check the Jujuy Province tourism portal and the official site listing.',
    officialLinkLabel: 'Jujuy / Argentina Official Tourism Portal',
    sourcesTitle: 'Sources & References',
    sourcesIntro:
      'This guide is compiled from verifiable official, academic and heritage sources:',
    imageCopyright:
      'Image rights notice: all images displayed on this website remain the property and copyright of their original photographers.',
    napTitle: 'Official contact details',
    napNameLabel: 'Name',
    napAddressLabel: 'Address',
    napPhoneLabel: 'Phone',
  },
  zh: {
    h1: 'Pucará de Tilcara（蒂尔卡拉古堡）：阿根廷胡胡伊省考古遗址',
    aboutTitle: '关于 Pucará de Tilcara（蒂尔卡拉古堡）',
    aboutIntro:
      '欢迎来到 **Pucará de Tilcara**，它被广泛认可为乌马瓦卡峡谷的核心 **Pucará（古堡）**。它坐落于**阿根廷胡胡伊省蒂尔卡拉**的中心地带，是造访该地区旅行者的重要枢纽——这座由奥马瓜卡人建造的前印加堡垒，位于联合国教科文组织世界文化遗产乌马瓦卡峡谷（Quebrada de Humahuaca，2003 年列入）的核心地带。',
    breadcrumb: ['Pucará de Tilcara', '蒂尔卡拉', '胡胡伊省', '阿根廷'],
    nearbySentence:
      '在参观 **Pucará de Tilcara** 时，游客可以轻松探索周边的历史地标与景点，包括**七色山（Cerro de los Siete Colores）**和**乌马瓦卡峡谷（Quebrada de Humahuaca）**。',
    landmarksTitle: 'Pucará 周边的地标与景点',
    landmarksIntro: 'Pucará de Tilcara 是通往独特遗产走廊的门户，以下地点最适合与本次参观搭配游览：',
    landmarks: [
      {
        name: '七色山（Cerro de los Siete Colores）',
        description: '位于约 25 公里外的普尔马马卡（Purmamarca），层叠的色彩使其成为阿根廷西北部最具标志性的摄影胜地。',
        image: NEARBY_IMAGES[0],
      },
      {
        name: '乌马瓦卡峡谷（Quebrada de Humahuaca）',
        description: '全长 155 公里的联合国教科文组织世界遗产峡谷，串联蒂尔卡拉、乌马瓦卡与普尔马马卡，地貌色彩斑斓。',
        image: NEARBY_IMAGES[1],
      },
    ],
    locationTitle: 'Pucará de Tilcara 的地理位置与地图（蒂尔卡拉，胡胡伊省）',
    locationIntro:
      'Pucará de Tilcara 距离蒂尔卡拉镇中心约 1.5 公里，坐落在海拔 2,465 米的山丘上，可俯瞰整个乌马瓦卡峡谷。',
    officialTitle: '官方来源与权威链接',
    officialText: '如需门票、开放时间及区域旅游的官方最新信息，请查阅胡胡伊省旅游局官网与官方景点页面。',
    officialLinkLabel: '胡胡伊省 / 阿根廷官方旅游局门户',
    sourcesTitle: '资料来源与参考',
    sourcesIntro: '本指南基于可核实的官方、学术与遗产机构资料整理：',
    imageCopyright: '图片产权声明：本网站所展示的所有图片产权及版权均归原摄影者所有。',
    napTitle: '官方联系信息',
    napNameLabel: '名称',
    napAddressLabel: '地址',
    napPhoneLabel: '电话',
  },
  it: {
    h1: 'Pucará de Tilcara: Sito Archeologico a Tilcara, Jujuy',
    aboutTitle: 'Informazioni sul Pucará de Tilcara',
    aboutIntro:
      'Benvenuti al **Pucará de Tilcara**, ampiamente riconosciuto come il **Pucará** centrale della Quebrada de Humahuaca. Situato nel cuore di **Tilcara**, **Jujuy**, **Argentina**, è un punto di riferimento per i viaggiatori della regione: una fortezza preincaica costruita dal popolo omaguaca, nel cuore della Quebrada de Humahuaca, Patrimonio dell\'Umanità UNESCO dal 2003.',
    breadcrumb: ['Pucará de Tilcara', 'Tilcara', 'Jujuy', 'Argentina'],
    nearbySentence:
      'Visitando il **Pucará de Tilcara**, i viaggiatori possono esplorare facilmente i monumenti storici e i punti d\'interesse vicini, tra cui il **Cerro de los Siete Colores** e la **Quebrada de Humahuaca**.',
    landmarksTitle: 'Monumenti e Attrazioni intorno al Pucará',
    landmarksIntro:
      'Il Pucará de Tilcara è la porta d\'accesso a un corridoio patrimoniale unico. Questi sono i luoghi che si abbinano meglio alla visita:',
    landmarks: [
      {
        name: 'Cerro de los Siete Colores (Collina dei Sette Colori)',
        description:
          'A circa 25 km, a Purmamarca. Le sue fasce di colore lo rendono l\'icona fotografica del nord-ovest argentino.',
        image: NEARBY_IMAGES[0],
      },
      {
        name: 'Quebrada de Humahuaca',
        description:
          'Valle di 155 km, Patrimonio dell\'Umanità UNESCO, che unisce Tilcara, Humahuaca e Purmamarca tra paesaggi multicolori.',
        image: NEARBY_IMAGES[1],
      },
    ],
    locationTitle: 'Posizione e Mappa del Pucará de Tilcara a Tilcara, Jujuy',
    locationIntro:
      'Il Pucará de Tilcara si trova a circa 1,5 km dal centro del paese di Tilcara, su una collina a 2.465 m di altitudine, con viste panoramiche su tutta la Quebrada de Humahuaca.',
    officialTitle: 'Fonti ufficiali e link di riferimento',
    officialText:
      'Per informazioni ufficiali e aggiornate su biglietti, orari e turismo regionale, consulta il portale turistico della Provincia di Jujuy e la scheda ufficiale del sito.',
    officialLinkLabel: 'Portale Turistico Ufficiale di Jujuy / Argentina',
    sourcesTitle: 'Fonti e Riferimenti',
    sourcesIntro:
      'Questa guida è redatta a partire da fonti ufficiali, accademiche e patrimoniali verificabili:',
    imageCopyright:
      'Avviso sui diritti d\'immagine: la proprietà e il copyright di tutte le immagini mostrate in questo sito appartengono ai loro fotografi originali.',
    napTitle: 'Contatti ufficiali',
    napNameLabel: 'Nome',
    napAddressLabel: 'Indirizzo',
    napPhoneLabel: 'Telefono',
  },
};

export function getEntityContent(locale: Locale): EntityContent {
  return ENTITY_CONTENT[locale] || ENTITY_CONTENT.es;
}

/** 语义化图片 alt：{{ATTRACTION_FULL_NAME}} - {{描述}} in {{CITY}}, {{COUNTRY}} */
export function attractionAlt(descriptor: string): string {
  return `${ENTITY.fullName} - ${descriptor} in ${ENTITY.city}, ${ENTITY.country}`;
}
