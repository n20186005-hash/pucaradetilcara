import { translations } from '../i18n/translations';
import type { Locale } from '../i18n/config';
import { ENTITY } from './entity';

export function generateSchema(locale: string, baseUrl: string) {
  const root = baseUrl.replace(/\/$/, '');
  const localUrl = `${root}/${locale}`;
  const t = translations[(locale as Locale)] || translations.es;

  const name =
    locale === 'es'
      ? 'Pucará de Tilcara'
      : locale === 'zh'
        ? '蒂尔卡拉古堡'
        : locale === 'it'
          ? 'Pucará de Tilcara'
          : 'Pucará de Tilcara';

  const description =
    locale === 'es'
      ? 'Pucará de Tilcara en Jujuy, Argentina. Fortaleza preincaica en la Quebrada de Humahuaca, Patrimonio de la Humanidad UNESCO.'
      : locale === 'zh'
        ? '阿根廷胡胡伊省的蒂尔卡拉古堡（Pucará de Tilcara），乌马瓦卡峡谷中的前印加时期堡垒，联合国教科文组织世界遗产。'
        : locale === 'it'
          ? 'Pucará de Tilcara a Jujuy, Argentina. Fortezza preincaica nella Quebrada de Humahuaca, Patrimonio UNESCO.'
          : 'Pucará de Tilcara in Jujuy, Argentina. A pre-Inca fortress in the Quebrada de Humahuaca, UNESCO World Heritage Site.';

  const inLanguage =
    locale === 'es' ? 'es-AR' : locale === 'zh' ? 'zh-CN' : locale === 'it' ? 'it-IT' : 'en-US';

  // FAQ 结构化数据：复用页面 FAQ 文案（5~8 条），抢占 Featured Snippet / AI 概览卡片
  const faqMainEntity = t.faq.items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer.replace(/\s+/g, ' ').trim(),
    },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['TouristAttraction', 'Place', 'LandmarksOrHistoricalBuildings'],
        '@id': `${root}/#attraction`,
        name,
        alternateName: [
          'Pucará de Tilcara',
          'Pucará',
          '蒂尔卡拉古堡',
          'Fortaleza de Tilcara',
          'Fuerte Inca de Tilcara',
          'Inca Fort in Tilcara',
          `${ENTITY.city} ${ENTITY.fullName}`,
        ],
        description,
        url: root,
        image: ENTITY.images,
        isAccessibleForFree: false,
        geo: {
          '@type': 'GeoCoordinates',
          latitude: ENTITY.latitude,
          longitude: ENTITY.longitude,
        },
        hasMap: ENTITY.mapsShareUrl,
        address: {
          '@type': 'PostalAddress',
          // 遗址本身没有街道门牌；此处只保留可核实的地域层级，避免填入无效的 streetAddress
          addressLocality: ENTITY.city,
          addressRegion: ENTITY.province,
          postalCode: ENTITY.postalCode,
          addressCountry: ENTITY.countryCode,
        },
        telephone: ENTITY.telephone,
        publicAccess: true,
        touristType: ['Cultural tourism', 'Archaeological tourism', 'Historic site'],
        elevation: {
          '@type': 'QuantitativeValue',
          value: 2465,
          unitCode: 'MTR',
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '09:00',
          closes: '18:30',
        },
        priceRange: 'ARS 6.000–12.000',
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'geoCoordinate', value: 'CH7W+JG Tilcara, Jujuy' },
          {
            '@type': 'PropertyValue',
            name: 'altitude',
            value: '2.465 metros sobre el nivel del mar',
          },
          { '@type': 'PropertyValue', name: 'lastEntry', value: '17:15' },
          { '@type': 'PropertyValue', name: 'closedOn', value: 'Mondays (except public holidays)' },
          {
            '@type': 'PropertyValue',
            name: 'rainPolicy',
            value: 'The visiting route is suspended when it rains',
          },
          { '@type': 'PropertyValue', name: 'generalAdmission', value: 'ARS 12.000' },
          { '@type': 'PropertyValue', name: 'argentineResidents', value: 'ARS 6.000' },
          { '@type': 'PropertyValue', name: 'period', value: 'Siglo XII-XIII (preincaico)' },
          {
            '@type': 'PropertyValue',
            name: 'worldHeritage',
            value: 'Quebrada de Humahuaca (UNESCO 2003)',
          },
        ],
        sameAs: [
          ENTITY.mapsShareUrl,
          ENTITY.ubaUrl,
          ENTITY.govtNationalUrl,
          ENTITY.unescoUrl,
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: ENTITY.ratingValue,
          reviewCount: ENTITY.reviewCount,
          bestRating: '5',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${root}/#website`,
        url: localUrl,
        name,
        inLanguage,
        isAccessibleForFree: true,
        publisher: { '@id': `${root}/#organization` },
      },
      {
        '@type': 'Organization',
        '@id': `${root}/#organization`,
        name: 'Pucará de Tilcara Guide',
        url: root,
        logo: {
          '@type': 'ImageObject',
          url: ENTITY.logo,
        },
        sameAs: [ENTITY.mapsShareUrl],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${root}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: ENTITY.fullName,
            item: localUrl,
          },
          { '@type': 'ListItem', position: 2, name: ENTITY.city },
          { '@type': 'ListItem', position: 3, name: ENTITY.province },
          { '@type': 'ListItem', position: 4, name: ENTITY.country },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${root}/#faq`,
        inLanguage,
        mainEntity: faqMainEntity,
      },
    ],
  };
}
