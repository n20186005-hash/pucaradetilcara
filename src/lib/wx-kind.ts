/**
 * WMO 天气代码 → 语义分组。
 *
 * 单独成模块且不依赖任何其他文件，便于同时被服务端（weather.ts）
 * 与客户端（weather-advice.ts）复用，避免把整份站点数据打进前端包。
 */

export type WxKind =
  | 'clear'
  | 'mostlyClear'
  | 'partly'
  | 'overcast'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'showers'
  | 'snow'
  | 'storm';

export function wxKind(code: number): WxKind {
  const c = Number(code);
  if (!Number.isFinite(c)) return 'partly';
  if (c === 0) return 'clear';
  if (c === 1) return 'mostlyClear';
  if (c === 2) return 'partly';
  if (c === 3) return 'overcast';
  if (c === 45 || c === 48) return 'fog';
  if (c >= 51 && c <= 57) return 'drizzle';
  if ((c >= 61 && c <= 67) || c === 80 || c === 81 || c === 82) return 'rain';
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return 'snow';
  if (c >= 95) return 'storm';
  return 'partly';
}
