// ─── Tarih Yardımcı Fonksiyonları ─────────────────────────────────────────────

/**
 * ISO 8601 tarihini Türkçe göreceli zamana dönüştürür.
 * "3 gün önce", "2 saat önce" vb.
 */
export function formatRelativeDate(iso: string): string {
  const now = Date.now();
  const then = new Date(iso).getTime();
  const diff = now - then;

  const MINUTE = 60_000;
  const HOUR = 3_600_000;
  const DAY = 86_400_000;
  const WEEK = 7 * DAY;
  const MONTH = 30 * DAY;
  const YEAR = 365 * DAY;

  if (diff < MINUTE) return "az önce";
  if (diff < HOUR) return `${Math.floor(diff / MINUTE)} dakika önce`;
  if (diff < DAY) return `${Math.floor(diff / HOUR)} saat önce`;
  if (diff < WEEK) return `${Math.floor(diff / DAY)} gün önce`;
  if (diff < MONTH) return `${Math.floor(diff / WEEK)} hafta önce`;
  if (diff < YEAR) return `${Math.floor(diff / MONTH)} ay önce`;
  return `${Math.floor(diff / YEAR)} yıl önce`;
}
