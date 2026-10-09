export interface Seo {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImageAlt: string;
  siteName: string;
  keywords: string[];
}

/**
 * TDK 策略：抢占「horarios / precios / cómo llegar / altitud」等高意图长尾词。
 *
 * 标题结构统一为 `实体词 + 核心意图词`，并在标题与描述中前置年份以强化时效信号；
 * 年份在构建时动态求值，避免站点重新部署后标题过期。
 */
export function getSeo(locale: string): Seo {
  const YEAR = new Date().getFullYear();

  const map: Record<string, Seo> = {
    es: {
      title: `Pucará de Tilcara: Horarios, Entradas y Precios (${YEAR})`,
      description:
        'Visitá el Pucará de Tilcara en Jujuy. Consultá horarios, precios de entradas 2026, visitas guiadas, cómo llegar y consejos para recorrer el sitio arqueológico.',
      ogTitle: 'Pucará de Tilcara: horarios, entradas y cómo llegar',
      ogDescription:
        'Guía del visitante al Pucará de Tilcara en Tilcara, Jujuy: horarios, precios de entrada, altitud, mapa y consejos. Fortaleza preincaica, Patrimonio de la Humanidad UNESCO.',
      ogImageAlt: 'Pucará de Tilcara en Tilcara, Argentina',
      siteName: 'Guía de Pucará de Tilcara',
      keywords: [
        'Pucará de Tilcara',
        'Pucará de Tilcara horarios',
        'Pucará de Tilcara precios',
        'Pucará de Tilcara entrada',
        'Pucará de Tilcara altitud',
        'cómo llegar al Pucará de Tilcara',
        'fuerte inca en Tilcara',
        'Pucará de Tilcara Tilcara',
        'Tilcara altitud',
        'Tilcara',
        'Jujuy turismo',
        'Quebrada de Humahuaca',
        'Patrimonio de la Humanidad UNESCO',
        'sitio arqueológico',
        'preincaico',
        '蒂尔卡拉古堡',
        '胡胡伊旅游',
      ],
    },
    en: {
      title: 'Pucará de Tilcara: Opening Hours, Tickets & How to Get There',
      description:
        'Opening hours, ticket prices, map and altitude (2,465 m) of the Pucará de Tilcara archaeological site in Tilcara, Jujuy, Argentina. Plan your visit.',
      ogTitle: 'Pucará de Tilcara: opening hours, tickets and how to get there',
      ogDescription:
        'Visitor guide to Pucará de Tilcara in Tilcara, Jujuy: opening hours, ticket prices, altitude, map and tips. A pre-Inca fortress and UNESCO World Heritage site.',
      ogImageAlt: 'Pucará de Tilcara in Tilcara, Argentina',
      siteName: 'Pucará de Tilcara Travel Guide',
      keywords: [
        'Pucará de Tilcara',
        'Pucará de Tilcara opening hours',
        'Pucará de Tilcara tickets',
        'Pucará de Tilcara altitude',
        'inca fort in Tilcara',
        'how to get to Pucará de Tilcara',
        'Pucará de Tilcara Tilcara',
        'Tilcara',
        'Jujuy tourism',
        'Quebrada de Humahuaca',
        'UNESCO World Heritage',
        'archaeological site',
        'pre-Inca',
        '蒂尔卡拉古堡',
        '胡胡伊旅游',
      ],
    },
    zh: {
      title: `Pucará de Tilcara 蒂尔卡拉古堡：开放时间、门票与交通指南（${YEAR}）`,
      description:
        '蒂尔卡拉古堡（Pucará de Tilcara）开放时间、门票价格、海拔 2,465 米与交通指南，助你规划阿根廷胡胡伊省的印加遗址之旅。',
      ogTitle: 'Pucará de Tilcara 蒂尔卡拉古堡：开放时间、门票与交通',
      ogDescription:
        '蒂尔卡拉古堡参观指南：开放时间、门票价格、海拔高度、地图位置与游览建议。前印加堡垒，联合国教科文组织世界文化遗产。',
      ogImageAlt: '位于阿根廷蒂尔卡拉的 Pucará de Tilcara 古堡',
      siteName: '蒂尔卡拉古堡旅行指南',
      keywords: [
        'Pucará de Tilcara',
        'Pucará de Tilcara 开放时间',
        'Pucará de Tilcara 门票',
        'Pucará de Tilcara 海拔',
        '蒂尔卡拉古堡门票',
        '蒂尔卡拉印加堡垒',
        'Pucará de Tilcara Tilcara',
        'Tilcara',
        'Jujuy tourism',
        'Quebrada de Humahuaca',
        'UNESCO World Heritage',
        '蒂尔卡拉古堡',
        '胡胡伊旅游',
        '考古遗址',
        '前印加',
      ],
    },
    it: {
      title: `Pucará de Tilcara: Orari, Biglietti e Come Arrivare (${YEAR})`,
      description:
        'Orari, prezzi dei biglietti, mappa e altitudine (2.465 m) del sito archeologico Pucará de Tilcara a Tilcara, Jujuy, Argentina. Pianifica la visita.',
      ogTitle: 'Pucará de Tilcara: orari, biglietti e come arrivare',
      ogDescription:
        'Guida per il visitatore al Pucará de Tilcara a Tilcara, Jujuy: orari, prezzi dei biglietti, altitudine, mappa e consigli. Fortezza preincaica, Patrimonio dell\u2019Umanità UNESCO.',
      ogImageAlt: 'Pucará de Tilcara a Tilcara, Argentina',
      siteName: 'Guida di Pucará de Tilcara',
      keywords: [
        'Pucará de Tilcara',
        'Pucará de Tilcara orari',
        'Pucará de Tilcara biglietti',
        'Pucará de Tilcara altitudine',
        'forte inca a Tilcara',
        'come arrivare al Pucará de Tilcara',
        'Pucará de Tilcara Tilcara',
        'Tilcara',
        'Jujuy tourism',
        'Quebrada de Humahuaca',
        'UNESCO World Heritage',
        'sito archeologico',
        'preincaico',
        '蒂尔卡拉古堡',
        '胡胡伊旅游',
      ],
    },
  };
  return map[locale] || map.es;
}
