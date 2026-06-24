// ─── YouTube Data API v3 Servis Katmanı ──────────────────────────────────────
// Tüm API çağrıları burada merkezileştirilmiştir.
// Hiçbir zaman izin listesi dışına çıkmaz.

import type { Video, ApiError } from "@/types";
import {
  ALLOWED_CHANNELS,
  ALLOWED_CHANNEL_IDS,
  VIDEOS_PER_CHANNEL,
  type ChannelConfig,
} from "@/config/channels";

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY as string;
const BASE_URL = "https://www.googleapis.com/youtube/v3";

// ─── Yardımcı: API anahtarı kontrolü ─────────────────────────────────────────
function assertApiKey(): void {
  if (!API_KEY || API_KEY === "your_youtube_data_api_v3_key_here") {
    throw new Error(
      "YouTube API anahtarı bulunamadı. Lütfen .env dosyasına VITE_YOUTUBE_API_KEY ekleyin."
    );
  }
}

// ─── Güvenlik Filtresi: yalnızca izinli kanalların videoları ─────────────────
function assertChannelAllowed(channelId: string): void {
  if (!ALLOWED_CHANNEL_IDS.has(channelId)) {
    throw new Error(`Kanal erişim engellendi: ${channelId}`);
  }
}

// ─── Tek bir kanalın son videolarını çek ─────────────────────────────────────
async function fetchChannelVideos(channel: ChannelConfig): Promise<Video[]> {
  assertChannelAllowed(channel.channelId);

  const params = new URLSearchParams({
    key: API_KEY,
    channelId: channel.channelId,
    part: "snippet",
    order: "date",
    type: "video",
    maxResults: String(VIDEOS_PER_CHANNEL),
    // Shorts'ları hariç tut: 1 dakikadan uzun videolar
    videoDuration: "medium",
  });

  const res = await fetch(`${BASE_URL}/search?${params}`);

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    const apiMessage =
      errBody?.error?.message ?? `HTTP ${res.status}`;
    throw new Error(`YouTube API hatası (${channel.displayName}): ${apiMessage}`);
  }

  const data = await res.json();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data.items ?? []).map((item: any): Video => ({
    videoId: item.id?.videoId ?? "",
    title: item.snippet?.title ?? "Başlıksız",
    channelId: item.snippet?.channelId ?? channel.channelId,
    channelName: channel.displayName,
    publishedAt: item.snippet?.publishedAt ?? new Date().toISOString(),
    thumbnailUrl:
      item.snippet?.thumbnails?.high?.url ??
      item.snippet?.thumbnails?.medium?.url ??
      item.snippet?.thumbnails?.default?.url ??
      "",
  }));
}

// ─── Tüm izinli kanalların videolarını çek ve tarih sırasına göre birleştir ──
export async function fetchAllAllowedVideos(): Promise<Video[]> {
  assertApiKey();

  const results = await Promise.allSettled(
    ALLOWED_CHANNELS.map((ch) => fetchChannelVideos(ch))
  );

  const videos: Video[] = [];
  const errors: string[] = [];

  for (const result of results) {
    if (result.status === "fulfilled") {
      videos.push(...result.value);
    } else {
      errors.push(String(result.reason));
    }
  }

  // Tüm kanallar başarısız olduysa hata fırlat
  if (videos.length === 0 && errors.length > 0) {
    throw new Error(errors.join(" | "));
  }

  // Tarihe göre sırala (en yeni önce)
  return videos.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

// ─── API hatasını kullanıcı dostu mesaja dönüştür ────────────────────────────
export function parseApiError(err: unknown): ApiError {
  if (err instanceof Error) {
    if (err.message.includes("403")) {
      return { message: "API anahtarı geçersiz veya kota aşıldı.", code: 403 };
    }
    if (err.message.includes("API anahtarı")) {
      return { message: err.message, code: 0 };
    }
    return { message: err.message };
  }
  return { message: "Bilinmeyen bir hata oluştu." };
}
