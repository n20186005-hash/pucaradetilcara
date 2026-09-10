import { ENTITY } from './entity';
import { wxKind, type WxKind } from './wx-kind';

export { wxKind };
export type { WxKind };

export interface WeatherCurrent {
  temp: number;
  feels: number;
  humidity: number;
  wind: number;
  gust: number;
  code: number;
  uv: number;
  precip: number;
}

export interface WeatherDay {
  date: string;
  code: number;
  tmax: number;
  tmin: number;
  pop: number;
  uv: number;
  precipSum: number;
  gust: number;
  sunrise: string;
  sunset: string;
}

export interface WeatherData {
  current: WeatherCurrent;
  daily: WeatherDay[];
  updated: string;
  timezone: string;
}

const ENDPOINT = 'https://api.open-meteo.com/v1/forecast';

// 服务端内存缓存（构建/运行期间复用，减少重复请求）
let cache: { at: number; data: WeatherData } | null = null;
const TTL = 10 * 60 * 1000; // 10 分钟

function round(n: unknown, fallback = 0): number {
  const v = Number(n);
  return Number.isFinite(v) ? Math.round(v) : fallback;
}

function normalize(json: any): WeatherData {
  const c = json?.current ?? {};
  const d = json?.daily ?? {};
  const times: string[] = Array.isArray(d.time) ? d.time : [];
  const daily: WeatherDay[] = times.map((date, i) => ({
    date,
    code: round(d.weather_code?.[i]),
    tmax: round(d.temperature_2m_max?.[i]),
    tmin: round(d.temperature_2m_min?.[i]),
    pop: round(d.precipitation_probability_max?.[i]),
    uv: round(d.uv_index_max?.[i]),
    precipSum: Number.isFinite(Number(d.precipitation_sum?.[i])) ? Number(d.precipitation_sum?.[i]) : 0,
    gust: round(d.wind_gusts_10m_max?.[i]),
    sunrise: String(d.sunrise?.[i] ?? ''),
    sunset: String(d.sunset?.[i] ?? ''),
  }));
  return {
    current: {
      temp: round(c.temperature_2m),
      feels: round(c.apparent_temperature),
      humidity: round(c.relative_humidity_2m),
      wind: round(c.wind_speed_10m),
      gust: round(c.wind_gusts_10m),
      code: round(c.weather_code),
      uv: round(c.uv_index),
      precip: Number.isFinite(Number(c.precipitation)) ? Number(c.precipitation) : 0,
    },
    daily,
    updated: c.time ? String(c.time) : new Date().toISOString(),
    timezone: String(json?.timezone ?? ENTITY.timezone),
  };
}

/**
 * 在服务器端获取蒂尔卡拉实时天气与 7 日预报。
 * 请求失败（离线/超时）时返回 null，页面会退化为客户端补取，构建不会因此中断。
 */
export async function getWeather(): Promise<WeatherData | null> {
  if (cache && Date.now() - cache.at < TTL) return cache.data;

  const params = new URLSearchParams({
    latitude: String(ENTITY.latitude),
    longitude: String(ENTITY.longitude),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,uv_index',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,uv_index_max,wind_gusts_10m_max,sunrise,sunset',
    timezone: ENTITY.timezone,
    forecast_days: '7',
    wind_speed_unit: 'kmh',
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`${ENDPOINT}?${params.toString()}`, { signal: controller.signal });
    if (!res.ok) throw new Error(`weather request failed: ${res.status}`);
    const data = normalize(await res.json());
    cache = { at: Date.now(), data };
    return data;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/* ── 天气代码（WMO）→ 语义分组（见 wx-kind.ts） ── */

export const WX_ICONS: Record<WxKind, string> = {
  clear: '☀️',
  mostlyClear: '🌤️',
  partly: '⛅',
  overcast: '☁️',
  fog: '🌫️',
  drizzle: '🌦️',
  rain: '🌧️',
  showers: '🌦️',
  snow: '🌨️',
  storm: '⛈️',
};

const WX_LABELS: Record<string, Record<WxKind, string>> = {
  es: {
    clear: 'Despejado',
    mostlyClear: 'Mayormente despejado',
    partly: 'Parcialmente nublado',
    overcast: 'Nublado',
    fog: 'Niebla',
    drizzle: 'Llovizna',
    rain: 'Lluvia',
    showers: 'Chaparrones',
    snow: 'Nieve',
    storm: 'Tormenta',
  },
  en: {
    clear: 'Clear',
    mostlyClear: 'Mostly clear',
    partly: 'Partly cloudy',
    overcast: 'Overcast',
    fog: 'Fog',
    drizzle: 'Drizzle',
    rain: 'Rain',
    showers: 'Rain showers',
    snow: 'Snow',
    storm: 'Thunderstorm',
  },
  zh: {
    clear: '晴',
    mostlyClear: '晴间多云',
    partly: '多云',
    overcast: '阴',
    fog: '雾',
    drizzle: '毛毛雨',
    rain: '雨',
    showers: '阵雨',
    snow: '雪',
    storm: '雷暴',
  },
  it: {
    clear: 'Sereno',
    mostlyClear: 'Prevalentemente sereno',
    partly: 'Parzialmente nuvoloso',
    overcast: 'Coperto',
    fog: 'Nebbia',
    drizzle: 'Pioviggine',
    rain: 'Pioggia',
    showers: 'Rovesci',
    snow: 'Neve',
    storm: 'Temporale',
  },
};

export function wxLabel(code: number, locale: string): string {
  const kind = wxKind(code);
  const set = WX_LABELS[locale] || WX_LABELS.es;
  return set[kind];
}

export function wxLabelsFor(locale: string): Record<WxKind, string> {
  return WX_LABELS[locale] || WX_LABELS.es;
}

export function wxIcon(code: number): string {
  return WX_ICONS[wxKind(code)];
}

export const WX_LOCALE_TAG: Record<string, string> = {
  es: 'es-AR',
  en: 'en-US',
  zh: 'zh-CN',
  it: 'it-IT',
};
