// Pucará de Tilcara — 客户端交互（原生 JS，无框架）

import { buildAdvice, renderAdviceHtml, type AdviceLabels } from '../lib/weather-advice';

type AppLocale = 'es' | 'en' | 'zh' | 'it';
const LOCALES: AppLocale[] = ['es', 'en', 'zh', 'it'];

// PWA：注册 Service Worker（离线缓存）
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* ignore */
    });
  });
}

// 主题切换
const themeToggle = document.getElementById('theme-toggle');
themeToggle?.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* ignore */
  }
});

// 语言切换：替换路径首段 locale，保留 hash
document.querySelectorAll<HTMLButtonElement>('.lang-btn[data-locale]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const l = btn.dataset.locale as string;
    const segs = window.location.pathname.split('/').filter(Boolean);
    if (segs.length && (LOCALES as string[]).includes(segs[0])) {
      segs[0] = l;
    } else {
      segs.unshift(l);
    }
    window.location.href = '/' + segs.join('/') + window.location.hash;
  });
});

// 导航滚动态
const nav = document.getElementById('site-nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 80);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// 滚动揭示
const reveals = document.querySelectorAll('.reveal');
if (reveals.length) {
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
}

// FAQ 折叠
document.querySelectorAll<HTMLButtonElement>('.faq-question[data-faq]').forEach((q) => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    if (!item) return;
    const expanded = item.classList.toggle('expanded');
    q.querySelector('.faq-icon')?.classList.toggle('rotated', expanded);
  });
});

// 画廊：分类筛选 + 灯箱
const galleryItems = Array.from(document.querySelectorAll<HTMLElement>('.gallery-item'));
const galleryFilters = Array.from(document.querySelectorAll<HTMLButtonElement>('.gallery-filter'));
const catLabels: Record<string, string> = {};
galleryFilters.forEach((b) => {
  const key = b.dataset.filter || '';
  if (key) catLabels[key] = b.textContent?.trim() || '';
});
if (galleryFilters.length) {
  galleryFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      galleryFilters.forEach((b) => b.classList.toggle('active', b === btn));
      galleryItems.forEach((item) => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !show);
      });
    });
  });
}

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img') as HTMLImageElement | null;
const lightboxCaption = document.getElementById('lightbox-caption');
let lightboxIndex: number | null = null;

function visibleItems(): HTMLElement[] {
  return galleryItems.filter((el) => !el.classList.contains('hidden'));
}

function showLightbox(el: HTMLElement) {
  const img = el.querySelector('img');
  if (!img || !lightbox || !lightboxImg) return;
  lightboxImg.src = img.getAttribute('src') || '';
  lightboxImg.alt = img.alt;
  if (lightboxCaption) lightboxCaption.textContent = catLabels[el.dataset.category || ''] || '';
  lightbox.style.display = 'flex';
}

function openLightbox(item: HTMLElement) {
  const list = visibleItems();
  const idx = list.indexOf(item);
  if (idx === -1) return;
  lightboxIndex = idx;
  showLightbox(list[idx]);
}

function closeLightbox() {
  if (lightbox) lightbox.style.display = 'none';
  lightboxIndex = null;
}

function navLightbox(dir: number) {
  const list = visibleItems();
  if (!list.length) return;
  const base = lightboxIndex === null ? 0 : lightboxIndex;
  lightboxIndex = (base + dir + list.length) % list.length;
  showLightbox(list[lightboxIndex]);
}

galleryItems.forEach((item) => {
  item.addEventListener('click', () => openLightbox(item));
});
document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
document.getElementById('lightbox-prev')?.addEventListener('click', (e) => {
  e.stopPropagation();
  navLightbox(-1);
});
document.getElementById('lightbox-next')?.addEventListener('click', (e) => {
  e.stopPropagation();
  navLightbox(1);
});
lightbox?.addEventListener('click', closeLightbox);
window.addEventListener('keydown', (e) => {
  if (lightboxIndex === null) return;
  if (e.key === 'Escape') closeLightbox();
  else if (e.key === 'ArrowRight') navLightbox(1);
  else if (e.key === 'ArrowLeft') navLightbox(-1);
});

// 互动遗址地图
const sitemapMarkers = Array.from(document.querySelectorAll<HTMLButtonElement>('.sitemap-marker'));
const detailIndex = document.getElementById('sitemap-detail-index');
const detailName = document.getElementById('sitemap-detail-name');
const detailDesc = document.getElementById('sitemap-detail-desc');
if (sitemapMarkers.length && detailName && detailDesc) {
  const showZone = (m: HTMLButtonElement) => {
    const n = (sitemapMarkers.indexOf(m) + 1).toString().padStart(2, '0');
    if (detailIndex) detailIndex.textContent = n;
    detailName.textContent = m.dataset.name || '';
    detailDesc.textContent = m.dataset.desc || '';
    sitemapMarkers.forEach((x) => x.classList.toggle('active', x === m));
  };
  sitemapMarkers.forEach((m) => {
    m.addEventListener('mouseenter', () => showZone(m));
    m.addEventListener('focus', () => showZone(m));
    m.addEventListener('click', (e) => {
      e.stopPropagation();
      showZone(m);
    });
  });
  showZone(sitemapMarkers[0]);
}

// 天气小组件：读取服务端配置，客户端再获取一次最新数据并刷新
const weatherEl = document.getElementById('weather-widget');
const wxConfigEl = document.getElementById('wx-config');

interface WxUi {
  feels: string;
  humidity: string;
  wind: string;
  uv: string;
  precip: string;
  forecast: string;
  today: string;
  tomorrow: string;
  updated: string;
  unavailable: string;
  adviceTitle: string;
  adviceRisk: string;
  adviceOutfit: string;
  adviceActivity: string;
  adviceGear: string;
  adviceNoRisk: string;
}
interface WxConfig {
  lat: number;
  lon: number;
  tz: string;
  locale: string;
  updated: string;
  icons: Record<string, string>;
  labels: Record<string, string>;
  ui: WxUi;
}

if (weatherEl && wxConfigEl) {
  let cfg: WxConfig | null = null;
  try {
    cfg = JSON.parse(wxConfigEl.textContent || 'null');
  } catch {
    cfg = null;
  }

  if (cfg) {
    // 失效保护：若服务端快照已过期，隐藏「当前天气/7天预报」，改显气候季节参考
    const seasonalEl = document.getElementById('weather-seasonal');
    const isStale = (() => {
      if (!cfg!.updated) return false;
      const then = new Date(cfg!.updated).getTime();
      if (isNaN(then)) return false;
      return Date.now() - then > 7 * 24 * 3600 * 1000;
    })();
    if (isStale) {
      weatherEl.style.display = 'none';
      if (seasonalEl) seasonalEl.style.display = '';
    }

    const kindOf = (code: number): string => {
      if (code === 0) return 'clear';
      if (code === 1) return 'mostlyClear';
      if (code === 2) return 'partly';
      if (code === 3) return 'overcast';
      if (code === 45 || code === 48) return 'fog';
      if (code >= 51 && code <= 57) return 'drizzle';
      if ((code >= 61 && code <= 67) || code === 80 || code === 81 || code === 82) return 'rain';
      if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
      if (code >= 95) return 'storm';
      return 'partly';
    };
    const iconOf = (code: number): string => cfg!.icons?.[kindOf(code)] || '🌤️';
    const labelOf = (code: number): string => cfg!.labels?.[kindOf(code)] || '';
    const tags: Record<string, string> = { es: 'es-AR', en: 'en-US', zh: 'zh-CN', it: 'it-IT' };
    const tag = tags[cfg.locale] || 'es-AR';
    const dayName = (iso: string): string => {
      try {
        return new Intl.DateTimeFormat(tag, { weekday: 'short' }).format(new Date(`${iso}T12:00:00`));
      } catch {
        return iso;
      }
    };
    const escapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
    const esc = (s: unknown): string => String(s).replace(/[&<>"]/g, (c) => escapes[c] || c);

    const render = (data: any) => {
      const cur = data.current || {};
      const daily = data.daily || {};
      const times: string[] = daily.time || [];
      const days = times.map((d: string, i: number) => ({
        date: d,
        code: Number(daily.weather_code?.[i] ?? 0),
        tmax: Math.round(Number(daily.temperature_2m_max?.[i] ?? 0)),
        tmin: Math.round(Number(daily.temperature_2m_min?.[i] ?? 0)),
        pop: Math.round(Number(daily.precipitation_probability_max?.[i] ?? 0)),
        precipSum: Number(daily.precipitation_sum?.[i] ?? 0),
      }));
      const updated = String(cur.time || '').replace('T', ' ');

      const adviceLabels: AdviceLabels = {
        title: cfg!.ui.adviceTitle,
        risk: cfg!.ui.adviceRisk,
        outfit: cfg!.ui.adviceOutfit,
        activity: cfg!.ui.adviceActivity,
        gear: cfg!.ui.adviceGear,
        noRisk: cfg!.ui.adviceNoRisk,
      };
      const advice = buildAdvice(
        {
          temp: Math.round(Number(cur.temperature_2m)),
          feels: Math.round(Number(cur.apparent_temperature)),
          humidity: Math.round(Number(cur.relative_humidity_2m)),
          wind: Math.round(Number(cur.wind_speed_10m)),
          gust: Math.round(Number(cur.wind_gusts_10m)),
          uv: Math.round(Number(cur.uv_index)),
          code: Number(cur.weather_code),
          tmax: days[0]?.tmax ?? Math.round(Number(cur.temperature_2m)),
          tmin: days[0]?.tmin ?? Math.round(Number(cur.temperature_2m)),
          pop: days[0]?.pop ?? 0,
          precipSum: days[0]?.precipSum ?? 0,
        },
        cfg!.locale
      );
      weatherEl.innerHTML = `
        <div class="weather-now">
          <div class="weather-now-icon" aria-hidden="true">${iconOf(Number(cur.weather_code))}</div>
          <div class="weather-now-main">
            <div class="weather-temp">${Math.round(Number(cur.temperature_2m))}<span class="weather-unit">°C</span></div>
            <div class="weather-desc">${esc(labelOf(Number(cur.weather_code)))}</div>
          </div>
          <div class="weather-meta">
            <span>${esc(cfg!.ui.feels)}: <b>${Math.round(Number(cur.apparent_temperature))}°C</b></span>
            <span>${esc(cfg!.ui.humidity)}: <b>${Math.round(Number(cur.relative_humidity_2m))}%</b></span>
            <span>${esc(cfg!.ui.wind)}: <b>${Math.round(Number(cur.wind_speed_10m))} km/h</b></span>
            <span>${esc(cfg!.ui.uv)}: <b>${Math.round(Number(cur.uv_index))}</b></span>
          </div>
        </div>
        <div class="weather-updated">${esc(cfg!.ui.updated)}: ${esc(updated)}</div>
        <div class="weather-forecast">
          <div class="weather-forecast-title">${esc(cfg!.ui.forecast)}</div>
          <div class="weather-days">
            ${days
              .map(
                (d, i) => `
              <div class="weather-day">
                <div class="weather-day-name">${esc(i === 0 ? cfg!.ui.today : i === 1 ? cfg!.ui.tomorrow : dayName(d.date))}</div>
                <div class="weather-day-icon" aria-hidden="true">${iconOf(d.code)}</div>
                <div class="weather-day-temps"><span class="wx-max">${d.tmax}°</span><span class="wx-min">${d.tmin}°</span></div>
                <div class="weather-day-pop" title="${esc(cfg!.ui.precip)}">💧 ${d.pop}%</div>
              </div>`
              )
              .join('')}
          </div>
        </div>
        ${renderAdviceHtml(advice, adviceLabels)}`;
    };

    const params = new URLSearchParams({
      latitude: String(cfg.lat),
      longitude: String(cfg.lon),
      current:
        'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,uv_index',
      daily:
        'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,uv_index_max,wind_gusts_10m_max,sunrise,sunset',
      timezone: cfg.tz,
      forecast_days: '7',
      wind_speed_unit: 'kmh',
    });
    fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (data && data.current && data.daily) {
          weatherEl.style.display = '';
          if (seasonalEl) seasonalEl.style.display = 'none';
          render(data);
        }
      })
      .catch(() => {
        /* 保留服务端渲染的数据（或失效保护下的气候参考） */
      });
  }
}
