import type { Locale } from '../i18n/translations';

export type TopicSlug = 'horarios-y-precios' | 'como-llegar' | 'historia' | 'que-ver';

export const TOPIC_SLUGS: TopicSlug[] = ['horarios-y-precios', 'como-llegar', 'historia', 'que-ver'];

export interface TopicSection {
  title: string;
  body: string;
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface TopicContent {
  h1: string;
  intro: string;
  sections: TopicSection[];
  faq: TopicFaq[];
}

export const TOPICS: Record<Locale, Record<TopicSlug, TopicContent>> = {
  es: {
    'horarios-y-precios': {
      h1: 'Horarios y Precios del Pucará de Tilcara',
      intro:
        'Toda la información práctica para visitar el sitio arqueológico: cuándo abre, hasta qué hora se puede entrar, cuánto cuesta la entrada y cómo reservar la visita guiada.',
      sections: [
        {
          title: 'Horario de visita',
          body: 'De marzo a diciembre, el Pucará abre de martes a domingo de 09:00 a 18:30, con último ingreso a las 17:15. Los lunes permanece cerrado. En enero abre todos los días, incluidos los lunes. Ante lluvias fuertes, la visita puede suspenderse por seguridad en los senderos.',
        },
        {
          title: 'Entradas y precios',
          body: 'Se compra en la boletería del sitio. Hay entrada general y tarifas reducidas para estudiantes, jubilados y residentes de Tilcara con credencial vigente; los menores entran gratis. Los valores se actualizan anualmente, así que confirmá el importe actual en la boletería o en la web del Centro Universitario Tilcara (UBA).',
        },
        {
          title: 'Visitas guiadas y reserva',
          body: 'La visita por tu cuenta no requiere reserva: comprás la entrada y recorrés el sitio. La visita guiada sí se reserva a través del formulario online semanal del Centro Universitario Tilcara (UBA); las plazas son limitadas y se abren por tandas.',
        },
      ],
      faq: [
        { q: '¿A qué hora cierra el Pucará?', a: 'Cierra a las 18:30, pero el último ingreso es a las 17:15. En enero abre todos los días; de marzo a diciembre, los lunes está cerrado.' },
        { q: '¿Cuánto cuesta la entrada?', a: 'Hay entrada general y descuentos para estudiantes, jubilados y residentes locales; los menores entran gratis. Confirmá el valor vigente en la boletería, ya que se ajusta cada año.' },
        { q: '¿Se puede entrar los lunes?', a: 'De marzo a diciembre el sitio está cerrado los lunes. Solo en enero abre también los lunes.' },
        { q: '¿Necesito reservar?', a: 'Para la visita libre, no. Para la visita guiada, sí: se reserva por el formulario online del Centro Universitario Tilcara (UBA).' },
        { q: '¿Abre si llueve?', a: 'Con lluvia intensa la visita puede suspenderse por seguridad en los senderos. Conviene consultar el estado del clima antes de salir.' },
      ],
    },
    'como-llegar': {
      h1: 'Cómo Llegar al Pucará de Tilcara',
      intro:
        'Cómo llegar al sitio arqueológico: distancias desde Salta, Jujuy y Humahuaca, transporte público, y el corto camino a pie desde el pueblo de Tilcara.',
      sections: [
        {
          title: 'En auto o colectivo',
          body: 'El Pucará está sobre la Ruta Nacional 9, a la entrada norte de Tilcara. Desde San Salvador de Jujuy son ~84 km (1 h 15); desde Salta ~240 km (3 h 30) por la RN-9; desde Humahuaca ~43 km (40 min). Hay servicios de ómnibus de línea que paran en Tilcara.',
        },
        {
          title: 'Desde el pueblo de Tilcara',
          body: 'La entrada al sitio queda a unos 1,2 km de la plaza de Tilcara (15 min a pie, cuesta suave). También podés tomar un remis o taxi en la plaza. Hay estacionamiento en la entrada.',
        },
        {
          title: 'En transporte público',
          body: 'Ómnibus de Jujuy y Salta llegan a la terminal de Tilcara; desde ahí es corto hasta la entrada, a pie o en remis. Consultá frecuencias y horarios en las terminales.',
        },
      ],
      faq: [
        { q: '¿Cómo llego desde Salta?', a: 'Por la RN-9, unos 240 km (3 h 30) hasta Tilcara; luego 1,2 km a la entrada del sitio.' },
        { q: '¿Hay estacionamiento?', a: 'Sí, en la entrada al sitio. El pueblo de Tilcara también tiene estacionamiento público.' },
        { q: '¿Se puede ir a pie?', a: 'Sí: desde la plaza de Tilcara son ~1,2 km (15 min) por camino señalizado.' },
        { q: '¿Desde Humahuaca?', a: 'Unos 43 km por la RN-9 (40 min) hacia el sur, hasta la entrada norte de Tilcara.' },
        { q: '¿Transporte público?', a: 'Ómnibus de línea a la terminal de Tilcara; desde ahí a pie o en remis hasta la entrada.' },
      ],
    },
    historia: {
      h1: 'Historia del Pucará de Tilcara',
      intro:
        'Del asentamiento omaguaca a la restauración moderna: quiénes construyeron el Pucará, el paso del Imperio Inca y lo que dicen las investigaciones arqueológicas actuales.',
      sections: [
        {
          title: 'Los omaguaca',
          body: 'El Pucará fue un importante centro de los pueblos omaguaca de la Quebrada de Humahuaca, ocupado al menos desde el siglo XI. Sus recintos de piedra, corrales y necrópolis muestran una sociedad organizada de pastoreo y comercio.',
        },
        {
          title: 'El Imperio Inca',
          body: 'A partir del siglo XV, la región se integró al Tawantinsuyu. El Qhapaq Ñan (camino incaico) cruzaba la Quebrada, y el Pucará quedó dentro de esa red de control y movilidad.',
        },
        {
          title: 'Redescubrimiento y restauración',
          body: 'En 1908 el arqueólogo Juan Bautista Ambrosetti realizó las primeras excavaciones y la restauración, que devolvió al sitio su trazado visible. Hoy depende del Centro Universitario Tilcara (UBA).',
        },
        {
          title: 'Estudios arqueológicos modernos',
          body: 'Durante décadas se lo describió como una fortaleza defensiva. Investigaciones más recientes cuestionan ese carácter puramente militar: la disposición de los recintos, los corrales y la necrópolis apuntan también a un asentamiento urbano, ceremonial y de pastoreo. Mantenemos el nombre popular de «Pucará», pero su función exacta sigue en debate.',
        },
      ],
      faq: [
        { q: '¿Quiénes construyeron el Pucará?', a: 'Los pueblos omaguaca de la Quebrada de Humahuaca, con ocupación documentada al menos desde el siglo XI.' },
        { q: '¿Es una fortaleza defensiva?', a: 'Tradicionalmente se lo describió así, pero estudios recientes sugieren también un rol urbano, ceremonial y de pastoreo. Su función exacta es debatida.' },
        { q: '¿Cuándo lo restauró Ambrosetti?', a: 'En 1908, con las primeras excavaciones y la restauración que le dieron su trazado actual.' },
        { q: '¿Es Patrimonio de la Humanidad?', a: 'Está dentro de la Quebrada de Humahuaca, declarada Patrimonio de la Humanidad por la UNESCO en 2003; el Pucará no es un sitio UNESCO por sí mismo.' },
        { q: '¿Cuántos años tiene?', a: 'Sus ocupaciones humanas se remontan al menos al siglo XI, con más de mil años de historia en la Quebrada.' },
      ],
    },
    'que-ver': {
      h1: 'Qué Ver en el Pucará de Tilcara',
      intro:
        'Recorrido recomendado dentro del sitio, los mejores miradores para fotografiar la Quebrada, y los pueblos imperdibles cerca de Tilcara.',
      sections: [
        {
          title: 'Recorrido dentro del sitio',
          body: 'Entrá por la boletería y subí por las terrazas: plaza principal, iglesia restaurada, el Monumento al Indio, los corrales de camélidos y la necrópolis. El sendero principal es de unos 600 m y se hace en 1 a 1,5 h sin prisa.',
        },
        {
          title: 'Miradores y fotos',
          body: 'Desde la parte alta hay vistas amplias de la Quebrada y del Río Grande. La luz de la mañana y la del atardecer son las mejores para fotografiar los cerros de colores.',
        },
        {
          title: 'Alrededores',
          body: 'Desde Tilcara podés visitar Purmamarca (Serranías de Hornocal y la Cuesta de 7 Colores), Humahuaca, Maimará y la Garganta de la Flecha, todo dentro de la Quebrada de Humahuaca.',
        },
      ],
      faq: [
        { q: '¿Cuánto dura la visita?', a: 'Entre 1 y 1,5 h recorriendo con calma las terrazas y el mirador.' },
        { q: '¿Qué no me puedo perder?', a: 'El Monumento al Indio, la necrópolis y la vista de la Quebrada desde la parte alta.' },
        { q: '¿Dónde sacar las mejores fotos?', a: 'En la zona alta del sitio, a la mañana temprano o al atardecer, cuando la luz realza los cerros.' },
        { q: '¿Qué visitar cerca?', a: 'Purmamarca (7 Colores), Humahuaca, Maimará y la Garganta de la Flecha, en la misma Quebrada.' },
        { q: '¿Mejor horario?', a: 'A la mañana temprano o al atardecer: menos sol fuerte y mejor luz para fotos.' },
      ],
    },
  },
  en: {
    'horarios-y-precios': {
      h1: 'Pucará de Tilcara: Hours & Ticket Prices',
      intro:
        'All the practical info for visiting the archaeological site: opening times, last entry, ticket prices and how to book a guided tour.',
      sections: [
        {
          title: 'Opening hours',
          body: 'From March to December the Pucará is open Tuesday to Sunday, 09:00–18:30, with last entry at 17:15. It is closed on Mondays. In January it opens every day, including Mondays. Heavy rain may suspend the visit for safety on the paths.',
        },
        {
          title: 'Tickets & prices',
          body: 'Buy at the on-site box office. There is a general admission and reduced rates for students, pensioners and Tilcara residents with valid ID; children enter free. Prices are revised annually, so confirm the current amount at the box office or on the Centro Universitario Tilcara (UBA) website.',
        },
        {
          title: 'Guided tours & booking',
          body: 'Self-guided visits need no booking — buy a ticket and explore. Guided visits are booked via the Centro Universitario Tilcara (UBA) weekly online form; places are limited and open in batches.',
        },
      ],
      faq: [
        { q: 'What time does the Pucará close?', a: 'It closes at 18:30, but last entry is 17:15. In January it opens daily; from March to December it is closed Mondays.' },
        { q: 'How much is the ticket?', a: 'General admission with discounts for students, pensioners and local residents; children free. Confirm the current price at the box office, as it changes each year.' },
        { q: 'Can I enter on Monday?', a: 'From March to December the site is closed on Mondays. Only in January does it also open Mondays.' },
        { q: 'Do I need a reservation?', a: 'Not for a self-guided visit. For a guided visit, yes — book via the Centro Universitario Tilcara (UBA) online form.' },
        { q: 'Is it open when it rains?', a: 'Heavy rain may suspend the visit for safety on the paths. Check the weather before you go.' },
      ],
    },
    'como-llegar': {
      h1: 'How to Get to Pucará de Tilcara',
      intro:
        'How to reach the archaeological site: distances from Salta, Jujuy and Humahuaca, public transport, and the short walk from Tilcara village.',
      sections: [
        {
          title: 'By car or bus',
          body: 'The Pucará sits on Route 9 at the north entrance to Tilcara. From San Salvador de Jujuy it\'s ~84 km (1h15); from Salta ~240 km (3h30) via RN-9; from Humahuaca ~43 km (40 min). Long-distance buses stop in Tilcara.',
        },
        {
          title: 'From Tilcara village',
          body: 'The site entrance is about 1.2 km from Tilcara\'s main square (15 min on foot, gentle slope). You can also take a remis or taxi from the square. There is parking at the entrance.',
        },
        {
          title: 'Public transport',
          body: 'Buses from Jujuy and Salta arrive at Tilcara\'s terminal; from there it\'s a short walk or remis to the entrance. Check frequencies and times at the terminals.',
        },
      ],
      faq: [
        { q: 'How do I get from Salta?', a: 'Via RN-9, about 240 km (3h30) to Tilcara; then 1.2 km to the site entrance.' },
        { q: 'Is there parking?', a: 'Yes, at the site entrance. Tilcara village also has public parking.' },
        { q: 'Can I walk?', a: 'Yes: about 1.2 km (15 min) on a signed path from Tilcara\'s main square.' },
        { q: 'From Humahuaca?', a: 'About 43 km south on RN-9 (40 min) to the north entrance of Tilcara.' },
        { q: 'Public transport?', a: 'Line buses to Tilcara\'s terminal; from there on foot or by remis to the entrance.' },
      ],
    },
    historia: {
      h1: 'History of Pucará de Tilcara',
      intro:
        'From the Omaguaca settlement to modern restoration: who built the Pucará, the Inca Empire\'s passage, and what current archaeological research says.',
      sections: [
        {
          title: 'The Omaguaca',
          body: 'The Pucará was a major center of the Omaguaca peoples of the Quebrada de Humahuaca, occupied at least since the 11th century. Its stone enclosures, corrals and necropolis reveal an organized herding and trade society.',
        },
        {
          title: 'The Inca Empire',
          body: 'From the 15th century the region joined the Tawantinsuyu. The Qhapaq Ñan (Inca road) crossed the Quebrada, and the Pucará fell within that network of control and mobility.',
        },
        {
          title: 'Rediscovery and restoration',
          body: 'In 1908 archaeologist Juan Bautista Ambrosetti carried out the first excavations and restoration, giving the site its visible layout. Today it depends on the Centro Universitario Tilcara (UBA).',
        },
        {
          title: 'Modern archaeological research',
          body: 'For decades it was described as a defensive fortress. More recent research questions that purely military role: the enclosures, corrals and necropolis also point to an urban, ceremonial and pastoral settlement. We keep the popular name "Pucará", but its exact function is debated.',
        },
      ],
      faq: [
        { q: 'Who built the Pucará?', a: 'The Omaguaca peoples of the Quebrada de Humahuaca, with occupation documented at least since the 11th century.' },
        { q: 'Is it a defensive fortress?', a: 'Traditionally described as one, but recent studies also suggest an urban, ceremonial and pastoral role. Its exact function is debated.' },
        { q: 'When did Ambrosetti restore it?', a: 'In 1908, with the first excavations and restoration that gave it the current layout.' },
        { q: 'Is it a World Heritage Site?', a: 'It lies within the Quebrada de Humahuaca, a UNESCO World Heritage area since 2003; the Pucará is not a UNESCO site by itself.' },
        { q: 'How old is it?', a: 'Human occupation goes back at least to the 11th century — over a thousand years of history in the Quebrada.' },
      ],
    },
    'que-ver': {
      h1: 'What to See at Pucará de Tilcara',
      intro:
        'Recommended route inside the site, the best viewpoints to photograph the Quebrada, and the unmissable villages near Tilcara.',
      sections: [
        {
          title: 'Route inside the site',
          body: 'Enter at the box office and climb the terraces: main square, restored church, the Monumento al Indio, the camelid corrals and the necropolis. The main trail is about 600 m and takes 1 to 1.5 h at an easy pace.',
        },
        {
          title: 'Viewpoints & photos',
          body: 'From the upper part there are wide views of the Quebrada and the Río Grande. Morning and late-afternoon light are best for photographing the coloured hills.',
        },
        {
          title: 'Surroundings',
          body: 'From Tilcara you can visit Purmamarca (Hornocal range and the 7 Colours Hill), Humahuaca, Maimará and the Garganta de la Flecha, all within the Quebrada de Humahuaca.',
        },
      ],
      faq: [
        { q: 'How long is the visit?', a: 'Between 1 and 1.5 h, walking the terraces and viewpoint at an easy pace.' },
        { q: 'What should I not miss?', a: 'The Monumento al Indio, the necropolis and the view of the Quebrada from the upper part.' },
        { q: 'Where are the best photos?', a: 'In the upper part of the site, early morning or at sunset, when the light brings out the hills.' },
        { q: 'What to visit nearby?', a: 'Purmamarca (7 Colours), Humahuaca, Maimará and the Garganta de la Flecha, in the same Quebrada.' },
        { q: 'Best time of day?', a: 'Early morning or sunset: less harsh sun and better light for photos.' },
      ],
    },
  },
  zh: {
    'horarios-y-precios': {
      h1: '蒂尔卡拉古堡：开放时间与门票价格',
      intro: '参观这座考古遗址的全部实用信息：开放时间、最晚入场、门票价格以及导览参观如何预约。',
      sections: [
        { title: '开放时间', body: '3 月至 12 月，Pucará 周二至周日 09:00–18:30 开放，最晚入场 17:15；周一闭园。1 月每天开放（含周一）。遇强降雨时，为安全起见参观可能暂停。' },
        { title: '门票与价格', body: '在遗址售票处购买。设普通票，学生、退休人员及持有效证件的蒂尔卡拉居民可享优惠，儿童免费。票价每年调整，请以售票处或蒂尔卡拉大学中心（UBA）网站公布的最新金额为准。' },
        { title: '导览参观与预约', body: '自由参观无需预约，购票后即可游览。导览参观需通过蒂尔卡拉大学中心（UBA）每周开放的线上表单预约，名额有限、分批放出。' },
      ],
      faq: [
        { q: 'Pucará 几点闭园？', a: '18:30 闭园，最晚入场 17:15。1 月每日开放；3 月至 12 月周一闭园。' },
        { q: '门票多少钱？', a: '设普通票，学生、退休人员及本地居民可享优惠，儿童免费。票价每年变动，请以售票处为准。' },
        { q: '周一可以进入吗？', a: '3 月至 12 月周一闭园，仅 1 月周一也开放。' },
        { q: '需要预约吗？', a: '自由参观无需预约；导览参观需通过蒂尔卡拉大学中心（UBA）线上表单预约。' },
        { q: '下雨时开放吗？', a: '强降雨时步道出于安全可能暂停参观，出发前请留意天气。' },
      ],
    },
    'como-llegar': {
      h1: '如何前往蒂尔卡拉古堡',
      intro: '如何到达这座考古遗址：从萨尔塔、胡胡伊与乌马瓦卡的距离、公共交通，以及从蒂尔卡拉镇步行前往的短途路线。',
      sections: [
        { title: '自驾或长途巴士', body: 'Pucará 位于 9 号国道蒂尔卡拉北侧入口。距圣萨尔瓦多-德胡胡伊约 84 公里（1小时15分）；距萨尔塔约 240 公里（3小时30分，经 RN-9）；距乌马瓦卡约 43 公里（40 分）。长途巴士在蒂尔卡拉停靠。' },
        { title: '从蒂尔卡拉镇出发', body: '遗址入口距镇中心广场约 1.2 公里（步行约 15 分钟，缓坡）。也可在广场乘坐 remis 或出租车。入口处设有停车场。' },
        { title: '公共交通', body: '从胡胡伊、萨尔塔发出的巴士抵达蒂尔卡拉客运站；由此步行或乘 remis 即到入口。班次与时间请咨询车站。' },
      ],
      faq: [
        { q: '如何从萨尔塔前往？', a: '经 RN-9 约 240 公里（3小时30分）到蒂尔卡拉，再走 1.2 公里即到遗址入口。' },
        { q: '有停车场吗？', a: '有，在遗址入口处；蒂尔卡拉镇也设有公共停车场。' },
        { q: '可以步行吗？', a: '可以：从镇中心广场沿标识路线步行约 1.2 公里（15 分钟）。' },
        { q: '从乌马瓦卡怎么走？', a: '沿 RN-9 向南约 43 公里（40 分），到蒂尔卡拉北侧入口。' },
        { q: '公共交通？', a: '长途巴士抵达蒂尔卡拉客运站，由此步行或乘 remis 到入口。' },
      ],
    },
    historia: {
      h1: '蒂尔卡拉古堡的历史',
      intro: '从奥马瓜卡人的聚落，到现代修复：谁建造了 Pucará、印加帝国的足迹，以及当代考古研究的发现。',
      sections: [
        { title: '奥马瓜卡人', body: 'Pucará 是乌马瓦卡峡谷奥马瓜卡人的重要中心，至少自 11 世纪便有人居住。其石砌房舍、畜栏与墓地显示出一支组织有序、以畜牧与贸易为生的社会。' },
        { title: '印加帝国', body: '15 世纪起，这一地区并入印加帝国（Tawantinsuyu）。印加古道（Qhapaq Ñan）横穿峡谷，Pucará 正位于这一控制与交通网络之中。' },
        { title: '重新发现与修复', body: '1908 年，考古学家 Juan Bautista Ambrosetti 进行了首次发掘与修复，使遗址呈现今日的格局。现由蒂尔卡拉大学中心（UBA）管理。' },
        { title: '现代考古研究', body: '数十年来它一直被描述为防御堡垒。较新的研究对这种纯军事属性提出质疑：房舍布局、畜栏与墓地也表明其兼具居住、仪式与畜牧功能。本指南沿用「Pucará」之名，但其确切功能仍有争议。' },
      ],
      faq: [
        { q: '谁建造了 Pucará？', a: '乌马瓦卡峡谷的奥马瓜卡人，其居住历史至少可追溯到 11 世纪。' },
        { q: '它是防御堡垒吗？', a: '传统上如此描述，但近期研究也指向居住、仪式与畜牧等多种功能，确切用途仍有争议。' },
        { q: 'Ambrosetti 何时修复？', a: '1908 年，通过首次发掘与修复确立了今日可见的格局。' },
        { q: '它是世界遗产吗？', a: '它位于乌马瓦卡峡谷之内，该峡谷于 2003 年列入联合国教科文组织世界遗产；Pucará 本身并非独立的世界遗产。' },
        { q: '它有多久历史？', a: '人类居住至少可追溯至 11 世纪，在峡谷中已逾千年。' },
      ],
    },
    'que-ver': {
      h1: '蒂尔卡拉古堡看点',
      intro: '遗址内的推荐路线、拍摄峡谷的最佳观景点，以及蒂尔卡拉周边不可错过的村镇。',
      sections: [
        { title: '遗址内路线', body: '从售票处进入，沿层层台地而上：主广场、修复后的教堂、印第安人纪念碑、骆驼科畜栏与墓地。主步道约 600 米，从容游览需 1 至 1.5 小时。' },
        { title: '观景与拍照', body: '在遗址高处可俯瞰乌马瓦卡峡谷与格兰德河。清晨与黄昏的光线是拍摄彩色山峦的最佳时机。' },
        { title: '周边游览', body: '以蒂尔卡拉为据点，可前往普尔马马卡（奥诺卡尔山脉与七色山）、乌马瓦卡、迈马腊及箭峡，皆位于乌马瓦卡峡谷之内。' },
      ],
      faq: [
        { q: '参观要多久？', a: '从容走过台地与观景点约 1 至 1.5 小时。' },
        { q: '不可错过什么？', a: '印第安人纪念碑、墓地，以及从高处俯瞰峡谷的视野。' },
        { q: '哪里拍照最好？', a: '遗址高处，清晨或黄昏光线最能凸显山色。' },
        { q: '周边值得去哪？', a: '普尔马马卡（七色山）、乌马瓦卡、迈马腊与箭峡，同属一条峡谷。' },
        { q: '最佳时段？', a: '清晨或黄昏：日照不烈，光线更适合拍照。' },
      ],
    },
  },
  it: {
    'horarios-y-precios': {
      h1: 'Pucará de Tilcara: Orari e Prezzi',
      intro:
        'Tutte le informazioni pratiche per visitare il sito archeologico: orari di apertura, ultimo ingresso, prezzi dei biglietti e come prenotare la visita guidata.',
      sections: [
        {
          title: 'Orari di visita',
          body: 'Da marzo a dicembre il Pucará è aperto da martedì a domenica, 09:00–18:30, con ultimo ingresso alle 17:15. È chiuso il lunedì. A gennaio apre tutti i giorni, anche il lunedì. Con piogge forti la visita può essere sospesa per sicurezza.',
        },
        {
          title: 'Biglietti e prezzi',
          body: 'Si acquista alla biglietteria del sito. C\'è un\'intera e tariffe ridotte per studenti, pensionati e residenti di Tilcara con documento valido; i minori entrano gratis. I prezzi sono aggiornati ogni anno: conferma l\'importo attuale alla biglietteria o sul sito del Centro Universitario Tilcara (UBA).',
        },
        {
          title: 'Visite guidate e prenotazione',
          body: 'La visita autonoma non richiede prenotazione: compri il biglietto ed esplori. Quella guidata si prenota tramite il modulo online settimanale del Centro Universitario Tilcara (UBA); i posti sono limitati e aperti a scaglioni.',
        },
      ],
      faq: [
        { q: 'A che ora chiude il Pucará?', a: 'Chiude alle 18:30, ma l\'ultimo ingresso è alle 17:15. A gennaio apre tutti i giorni; da marzo a dicembre è chiuso il lunedì.' },
        { q: 'Quanto costa il biglietto?', a: 'C\'è un\'intera e riduzioni per studenti, pensionati e residenti locali; i minori entrano gratis. Conferma il prezzo attuale in biglietteria, perché cambia ogni anno.' },
        { q: 'Posso entrare di lunedì?', a: 'Da marzo a dicembre il sito è chiuso il lunedì. Solo a gennaio apre anche il lunedì.' },
        { q: 'Serve la prenotazione?', a: 'Per la visita libera, no. Per quella guidata, sì: si prenota tramite il modulo online del Centro Universitario Tilcara (UBA).' },
        { q: 'È aperto se piove?', a: 'Con piogge intense la visita può essere sospesa per sicurezza sui sentieri. Controlla il meteo prima di partire.' },
      ],
    },
    'como-llegar': {
      h1: 'Come Arrivare al Pucará di Tilcara',
      intro:
        'Come raggiungere il sito archeologico: distanze da Salta, Jujuy e Humahuaca, trasporto pubblico e la breve camminata dal paese di Tilcara.',
      sections: [
        {
          title: 'In auto o pullman',
          body: 'Il Pucará si trova sulla Ruta Nacional 9, all\'ingresso nord di Tilcara. Da San Salvador de Jujuy sono ~84 km (1h15); da Salta ~240 km (3h30) via RN-9; da Humahuaca ~43 km (40 min). I pullman a lunga percorrenza fermano a Tilcara.',
        },
        {
          title: 'Dal paese di Tilcara',
          body: 'L\'ingresso del sito è a circa 1,2 km dalla piazza di Tilcara (15 min a piedi, pendenza dolce). Puoi anche prendere un remis o taxi dalla piazza. C\'è parcheggio all\'ingresso.',
        },
        {
          title: 'Trasporto pubblico',
          body: 'I pullman da Jujuy e Salta arrivano alla stazione di Tilcara; da lì è breve a piedi o in remis fino all\'ingresso. Controlla frequenze e orari alle stazioni.',
        },
      ],
      faq: [
        { q: 'Come arrivo da Salta?', a: 'Via RN-9, circa 240 km (3h30) fino a Tilcara; poi 1,2 km fino all\'ingresso del sito.' },
        { q: 'C\'è parcheggio?', a: 'Sì, all\'ingresso del sito. Anche il paese di Tilcara ha parcheggio pubblico.' },
        { q: 'Posso andare a piedi?', a: 'Sì: circa 1,2 km (15 min) su un sentiero segnalato dalla piazza di Tilcara.' },
        { q: 'Da Humahuaca?', a: 'Circa 43 km a sud sulla RN-9 (40 min) fino all\'ingresso nord di Tilcara.' },
        { q: 'Trasporto pubblico?', a: 'Pullman di linea alla stazione di Tilcara; da lì a piedi o in remis fino all\'ingresso.' },
      ],
    },
    historia: {
      h1: 'Storia del Pucará di Tilcara',
      intro:
        'Dall\'insediamento omaguaca al restauro moderno: chi ha costruito il Pucará, il passaggio dell\'Impero Inca e ciò che dice la ricerca archeologica attuale.',
      sections: [
        {
          title: 'Gli omaguaca',
          body: 'Il Pucará fu un importante centro dei popoli omaguaca della Quebrada de Humahuaca, occupato almeno dall\'XI secolo. I suoi ambienti in pietra, i recinti e la necropoli rivelano una società organizzata di allevamento e commercio.',
        },
        {
          title: 'L\'Impero Inca',
          body: 'Dal XV secolo la regione entrò nel Tawantinsuyu. Il Qhapaq Ñan (cammino incaico) attraversava la Quebrada, e il Pucará ricadde in quella rete di controllo e mobilità.',
        },
        {
          title: 'Riscoperta e restauro',
          body: 'Nel 1908 l\'archeologo Juan Bautista Ambrosetti eseguì le prime scavo e il restauro, ridando al sito il suo tracciato visibile. Oggi dipende dal Centro Universitario Tilcara (UBA).',
        },
        {
          title: 'Ricerche archeologiche moderne',
          body: 'Per decenni è stato descritto come una fortezza difensiva. Ricerche più recenti mettono in discussione questo ruolo puramente militare: gli ambienti, i recinti e la necropoli suggeriscono anche un insediamento urbano, cerimoniale e di allevamento. Manteniamo il nome popolare di "Pucará", ma la sua funzione esatta è dibattuta.',
        },
      ],
      faq: [
        { q: 'Chi ha costruito il Pucará?', a: 'I popoli omaguaca della Quebrada de Humahuaca, con occupazione documentata almeno dall\'XI secolo.' },
        { q: 'È una fortezza difensiva?', a: 'Tradizionalmente descritto così, ma studi recenti suggeriscono anche un ruolo urbano, cerimoniale e di allevamento. La sua funzione esatta è dibattuta.' },
        { q: 'Quando Ambrosetti lo restaurò?', a: 'Nel 1908, con le prime scavo e il restauro che ne hanno definito l\'attuale tracciato.' },
        { q: 'È Patrimonio dell\'Umanità?', a: 'Si trova nella Quebrada de Humahuaca, area del Patrimonio UNESCO dal 2003; il Pucará non è un sito UNESCO di per sé.' },
        { q: 'Quanti anni ha?', a: 'L\'occupazione umana risale almeno all\'XI secolo, oltre mille anni di storia nella Quebrada.' },
      ],
    },
    'que-ver': {
      h1: 'Cosa Vedere al Pucará di Tilcara',
      intro:
        'Itinerario consigliato nel sito, i migliori punti panoramici per fotografare la Quebrada e i paesi imperdibili vicino a Tilcara.',
      sections: [
        {
          title: 'Itinerario nel sito',
          body: 'Entra dalla biglietteria e sale le terrazze: piazza principale, chiesa restaurata, il Monumento al Indio, i recinti per camelidi e la necropoli. Il sentiero principale è di circa 600 m e richiede 1–1,5 h con calma.',
        },
        {
          title: 'Panorami e foto',
          body: 'Dalla parte alta si aprono ampie vedute sulla Quebrada e sul Río Grande. La luce del mattino e del tramonto è la migliore per fotografare le colline colorate.',
        },
        {
          title: 'Dintorni',
          body: 'Da Tilcara puoi visitare Purmamarca (Serranías de Hornocal e la Cuesta di 7 Colori), Humahuaca, Maimará e la Garganta de la Flecha, tutti nella Quebrada de Humahuaca.',
        },
      ],
      faq: [
        { q: 'Quanto dura la visita?', a: 'Tra 1 e 1,5 h percorrendo con calma le terrazze e il punto panoramico.' },
        { q: 'Cosa non perdere?', a: 'Il Monumento al Indio, la necropoli e la vista della Quebrada dalla parte alta.' },
        { q: 'Dove fare le foto migliori?', a: 'Nella parte alta del sito, al mattino presto o al tramonto, quando la luce esalta le colline.' },
        { q: 'Cosa visitare nei dintorni?', a: 'Purmamarca (7 Colori), Humahuaca, Maimará e la Garganta de la Flecha, nella stessa Quebrada.' },
        { q: 'Quale orario migliore?', a: 'Al mattino presto o al tramonto: meno sole forte e luce migliore per le foto.' },
      ],
    },
  },
};
